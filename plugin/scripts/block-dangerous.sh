#!/bin/bash
# Pandacorp PreToolUse gate: blocks dangerous bash commands in Pandacorp projects.
# Exit 2 = block (stderr shown to the model). Exit 0 = allow.

# FAIL-CLOSED on our own plumbing (Fable-audit 2026-07-04 #9): a gate that silently allows
# everything when jq is missing is worse than no gate — it looks armed while disarmed.
command -v jq >/dev/null 2>&1 || { echo "BLOCKED: Pandacorp safety gate cannot parse its input (jq missing) — fix the environment before running Bash" >&2; exit 2; }

set -o pipefail

block() {
  echo "BLOCKED by Pandacorp policy: $1" >&2
  exit 2
}

input=$(cat) || block "falló la lectura interna de la entrada"
# A NUL byte in the command: bash drops it from $(…) below (so every rule would judge a different string), while
# zsh truncates the argument at it. Never a legitimate command: block outright, before anything else.
if printf '%s' "$input" | jq -e '(.tool_input.command // "") | contains("\u0000")' >/dev/null 2>&1; then
  echo "BLOCKED by Pandacorp policy: the command contains a NUL byte" >&2; exit 2
fi
cwd=$(printf '%s' "$input" | jq -er '.cwd // "."') || block "falló el análisis interno del directorio"
cmd=$(printf '%s' "$input" | jq -r '.tool_input.command // ""') || block "falló el análisis interno del comando"

# Scope: any project status or Pandacorp instruction file at the repo root or
# along the cwd's ancestor chain. CLAUDE.md may be only @AGENTS.md (DEC-13).
# Intermediate project roots matter when a monorepo's own root has no marker.
scope_root=$(git -C "$cwd" rev-parse --show-toplevel 2>/dev/null)
scope_boundary=${scope_root:-/}
scope_root=$(cd "${scope_root:-$cwd}" 2>/dev/null && pwd -P) || block "falló la normalización interna de la ruta de alcance"
scope_boundary=$(cd "$scope_boundary" 2>/dev/null && pwd -P) || block "falló la normalización interna del límite de alcance"
in_scope=0
_scope_at() {
  local file rc
  [ -f "$1/.pandacorp/status.yaml" ] && return 0
  for file in "$1/AGENTS.md" "$1/CLAUDE.md"; do
    [ -f "$file" ] || continue
    if grep -qs "Pandacorp" "$file" 2>/dev/null; then return 0; else rc=$?; fi
    [ "$rc" = 1 ] || block "falló la inspección interna del alcance"
  done
  return 1
}
_scope_at "$scope_root" && in_scope=1
d=$(cd "$cwd" 2>/dev/null && pwd -P) || block "falló la normalización interna del directorio"
while :; do
  _scope_at "$d" && in_scope=1
  if [ "$d" = "$scope_boundary" ] || [ "$d" = / ]; then break; fi
  d=$(dirname "$d") || block "falló la normalización interna del directorio superior"
done
[ "$in_scope" = "1" ] || exit 0

# Check plumbing explicitly: Bash suppresses ERR in conditionals, and Bash 3.2 can
# also fire inherited ERR traps on ordinary no-match predicates inside pipelines.
# Bash here-strings can fail to create temporaries and silently empty a token array. Check the
# configured temp location explicitly as well, independent of the host Bash here-string strategy.
gate_tmp=$(mktemp "${TMPDIR:-/tmp}/pandacorp-gate.XXXXXXXX") || block "falló la creación del archivo temporal interno"
# An error inside a conditional/subshell cannot rely on ERR propagation. Record it in the
# shared probe and check again at EXIT, so no suppressed child error can produce an allow.
_gate_error() {
  printf 'error\n' >> "$gate_tmp"
  block "$1"
}
_gate_exit() {
  local rc=$?
  trap - EXIT
  if [ "$rc" = 0 ] && { [ ! -f "$gate_tmp" ] || [ -s "$gate_tmp" ]; }; then
    echo "BLOCKED by Pandacorp policy: falló un paso interno del control de seguridad" >&2
    rc=2
  fi
  rm -f "$gate_tmp" || rc=2
  exit "$rc"
}
trap _gate_exit EXIT
# grep's no-match exit is a predicate, not a plumbing error. Every other helper failure
# must survive conditional/pipeline contexts, where Bash deliberately suppresses ERR.
grep() {
  local rc arg quiet=0
  local -a args=()
  # Drain piped input even after a match. grep -q can close early, making its producer
  # fail with SIGPIPE under pipefail and turning a positive policy predicate into false.
  for arg in "$@"; do
    case "$arg" in
      -q) quiet=1 ;;
      -Eq) quiet=1; args+=("-E") ;;
      -qs) quiet=1; args+=("-s") ;;
      *) args+=("$arg") ;;
    esac
  done
  if [ "$quiet" = 1 ]; then
    if command grep "${args[@]}" >/dev/null; then return 0; else rc=$?; fi
  else
    if command grep "${args[@]}"; then return 0; else rc=$?; fi
  fi
  [ "$rc" = 1 ] || _gate_error "falló la búsqueda interna con grep"
  return "$rc"
}
_checked_helper() {
  if command "$@"; then return 0; fi
  _gate_error "falló la herramienta interna: $1"
}
sed() { _checked_helper sed "$@"; }
tr() { _checked_helper tr "$@"; }
awk() { _checked_helper awk "$@"; }
pwd() { _checked_helper pwd "$@"; }
find() { _checked_helper find "$@"; }
wc() { _checked_helper wc "$@"; }
dirname() { _checked_helper dirname "$@"; }
basename() { _checked_helper basename "$@"; }

# ── BL-0202: git invocations, normalized, and whole-tree writes in a SHARED repository ──────────────
# Every git check below used to match the literal `git <verb>` text, so a global option in between
# (`git -C "$TOP" reset --hard …`, `git --literal-pathspecs clean -fdx`) slipped past all of them. Each
# git invocation is re-emitted as a normalized `git <verb> <args>` line (global options dropped) and the
# checks read the original command PLUS those lines.
#
# Then the BL-0202 rule itself (defense in depth under the build engine's own scoped commands): a
# repository that HOSTS a nested Pandacorp project (Mission Control inside the factory) is shared — the
# owner's parallel sessions keep uncommitted work all over it. A whole-tree git write there overwrites
# that work: `git reset --hard` (always whole-repository, whatever the cwd), and `git checkout`/`git
# restore`/`git clean` with no pathspec or a whole-tree one (`.`, `*`) run at the repository ROOT, or with
# a top-anchored pathspec (`:/`, `:(top)`) from anywhere. Run inside the project directory, `.` means
# the project, so that form stays allowed; an explicit path is always allowed.
_hosts_nested_project() { # $1 = repository toplevel → 0 if some <top>/<dir>/.pandacorp/status.yaml exists
  local f
  for f in "$1"/*/.pandacorp/status.yaml; do [ -f "$f" ] && return 0; done
  return 1
}
_unquote() { local t="$1"; t="${t%\"}"; t="${t#\"}"; t="${t%\'}"; t="${t#\'}"; printf '%s' "$t"; }
git_norm=""
gate_segments=$(printf '%s\n' "$cmd" | awk '{ gsub(/&&|\|\||[;|&]/, "\n"); print }')
while IFS= read -r seg; do
  read -ra toks <<< "$seg" || _gate_error "falló el análisis interno de los argumentos"
  n=${#toks[@]}; gi=-1
  # Only a git invocation in COMMAND position (after env assignments / a shell keyword or wrapper) — never
  # the word "git" inside prose (a commit message body line, an echo'd sentence).
  for ((k = 0; k < n; k++)); do
    tk="${toks[$k]#[({]}"
    case "$tk" in
      git|*/git) gi=$k; break ;;
      then|do|else|'!'|time|command|exec|xargs|sudo|nohup|env|'') continue ;;
      [A-Za-z_]*=*) continue ;;
      *) break ;;
    esac
  done
  [ "$gi" -ge 0 ] || continue
  i=$((gi + 1)); cdir=""; cunknown=0
  while [ "$i" -lt "$n" ]; do
    case "${toks[$i]}" in
      -C) cdir=$(_unquote "${toks[$((i + 1))]:-}"); i=$((i + 2)) ;;
      -c|--git-dir|--work-tree|--namespace) i=$((i + 2)) ;;
      --git-dir=*|--work-tree=*|--namespace=*|--literal-pathspecs|--glob-pathspecs|--noglob-pathspecs|--icase-pathspecs|--no-pager|--no-optional-locks|--no-replace-objects|--bare|-p|-P|--paginate) i=$((i + 1)) ;;
      *) break ;;
    esac
  done
  [ "$i" -lt "$n" ] || continue
  verb="${toks[$i]}"; args=("${toks[@]:$((i + 1))}")
  git_norm="$git_norm"$'\n'"git $verb ${args[*]}"
  case "$cdir" in *'$'*|*'`'*) cunknown=1 ;; esac

  kind=""; top_magic=0
  case "$verb" in
    reset)
      for a in "${args[@]}"; do [ "$a" = "--hard" ] && kind="reset"; done ;;
    checkout|restore|clean)
      specs=(); after_dd=0; skip_next=0; dry=0
      for a in "${args[@]}"; do
        a=$(_unquote "$a")
        if [ "$skip_next" = 1 ]; then skip_next=0; continue; fi
        if [ "$after_dd" = 1 ]; then specs+=("$a"); continue; fi
        case "$a" in
          --) after_dd=1 ;;
          -n|--dry-run) dry=1 ;;
          -e|--exclude|-s|--source|--pathspec-from-file|-b|-B|--orphan) skip_next=1 ;;
          --*) ;;
          -*n*) [ "$verb" = "clean" ] && dry=1 ;;   # combined short flags, e.g. clean -nd
          -*) ;;
          *) specs+=("$a") ;;
        esac
      done
      [ "$dry" = 1 ] && continue
      whole=0
      [ "$verb" = "clean" ] && [ "${#specs[@]}" -eq 0 ] && whole=1
      for a in "${specs[@]}"; do
        case "$a" in
          :/*|':(top)'*) whole=1; top_magic=1 ;;
          .|./|'*') whole=1 ;;
        esac
      done
      [ "$whole" = 1 ] && kind="whole" ;;
  esac
  [ -n "$kind" ] || continue

  if [ "$cunknown" = 1 ]; then effdir=""
  elif [ -n "$cdir" ]; then case "$cdir" in /*) effdir="$cdir" ;; *) effdir="$cwd/$cdir" ;; esac
  else effdir="$cwd"; fi
  top=$(git -C "${effdir:-$cwd}" rev-parse --show-toplevel 2>/dev/null) || continue
  _hosts_nested_project "$top" || continue
  nested=$(for f in "$top"/*/.pandacorp/status.yaml; do [ -f "$f" ] && basename "$(dirname "$(dirname "$f")")"; done | tr '\n' ' ')
  if [ "$kind" = "reset" ]; then
    block "git reset --hard rewinds the WHOLE repository, and this one hosts a nested Pandacorp project (${nested% }): it would discard other sessions' commits and uncommitted work outside your project. Restore only your project's files with an explicit pathspec (git checkout <sha> -- <project>/<path>), or ask the owner (BL-0202)"
  fi
  at_root=0
  if [ "$top_magic" = 1 ] || [ -z "$effdir" ]; then at_root=1
  elif [ "$effdir" -ef "$top" ]; then at_root=1; fi
  if [ "$at_root" = 1 ]; then
    block "whole-tree 'git $verb' at the root of a repository that hosts a nested Pandacorp project (${nested% }): it would overwrite other sessions' uncommitted work outside your project. Name explicit paths under your project (git $verb … -- <project>/<path>), or ask the owner (BL-0202)"
  fi
done <<< "$gate_segments"
git_cmd="$cmd$git_norm"

# (The recursive-delete gate sits below, after the protected-state and deploy-path helpers it uses.)

# Protected state paths (BL-0035, incident 2026-07-04: mission-control/.pandacorp wiped, the
# gitignored inbox lost for good — no git history by design). A recursive delete or an
# ignored-files clean aimed at the owner/state layer is NEVER routine: these paths are
# append-only/managed (archive to done/, never rm). If genuinely needed, the OWNER runs it.
#
# Hardened per Fable-audit 2026-07-04 #1 — the original pattern missed the incident's own vectors:
#   (a) flag order: GNU `rm path -r` (trailing flags) as well as `rm -r path`;
#   (b) PARENT-DIRECTORY deletes: `rm -rf mission-control` contains .pandacorp without naming it —
#       so any `rm -r` whose path operand resolves (relative to cwd) to a dir that CONTAINS a
#       protected path is blocked too;
#   (c) non-rm deleters: `find <protected> -delete`.
_protected_under() { # $1 = a path operand; returns 0 if it IS/CONTAINS/IS-INSIDE a protected path
  local p="$1" abs labs
  case "$p" in -*) return 1 ;; ""|"/"|"~") return 0 ;; esac   # bare /, ~ handled by the broad rule above
  case "$p" in /*) abs="$p" ;; "~/"*) abs="$HOME/${p#\~/}" ;; *) abs="$cwd/$p" ;; esac
  abs="${abs%/}"
  # Textual match on a lower-cased copy: APFS/HFS+ resolve .PANDACORP and Factory/Memory to the real folders.
  labs=$(printf '%s' "$abs" | tr '[:upper:]' '[:lower:]')
  # Direct mention or inside a protected subtree
  case "$labs" in
    *"/.pandacorp"|*"/.pandacorp/"*) return 0 ;;
    */factory/ideas|*/factory/ideas/*|*/factory/memory|*/factory/memory/*) return 0 ;;
    */factory/profile.md|*/factory/portfolio.md) return 0 ;;
  esac
  # Parent-directory delete: the target exists and CONTAINS a protected dir/file
  if [ -d "$abs" ]; then
    [ -e "$abs/.pandacorp" ] && return 0
    find "$abs" -maxdepth 3 -iname ".pandacorp" -print -quit 2>/dev/null | grep -q . && return 0
    case "$labs" in *"/factory") return 0 ;; esac
    [ -d "$abs/factory/ideas" ] || [ -d "$abs/factory/memory" ] && return 0
  fi
  return 1
}

# Local-deployment / locked-worktree protection (BL-0151, incident 2026-09-22: a worktree-cleanup
# pass ran `git worktree remove` on the live deploy worktree launchd was actively serving from,
# taking Mission Control down with a ghost cwd). Two independent signals, either one protects:
#   (a) the target is under the canonical local-deployments root (DR-089,
#       `/Users/Shared/local-deployments/**`) — this alone would have caught the ORIGINAL incident,
#       since the worktree was not yet locked when it was removed;
#   (b) `git worktree list --porcelain` reports the target as `locked` — generalizes the same
#       protection to any other worktree an operator has deliberately pinned, not just the deploy
#       root, without hardcoding a second project's path (BL-0151's own "Out of scope").
_is_protected_deploy_path() { # $1 = a path operand; returns 0 if it targets a live/locked deploy worktree
  local p="$1" abs real locked
  case "$p" in -*) return 1 ;; ""|"/"|"~") return 1 ;; esac
  case "$p" in /*) abs="$p" ;; "~/"*) abs="$HOME/${p#\~/}" ;; *) abs="$cwd/$p" ;; esac
  abs="${abs%/}"
  case "$(printf '%s' "$abs" | tr '[:upper:]' '[:lower:]')" in
    /users/shared/local-deployments|/users/shared/local-deployments/*) return 0 ;;
  esac
  # `git worktree list --porcelain` reports the PHYSICAL (symlink-resolved) path — macOS's own
  # /tmp and /var are themselves symlinks into /private, so a raw string match on $abs alone
  # false-negatives for any worktree under one of those. Resolve $abs the same way (only if it
  # still exists; an already-removed target has nothing left to protect via the lock check, but
  # the local-deployments prefix rule above still catches it either way).
  real="$abs"
  if [ -d "$abs" ]; then
    real=$(cd "$abs" 2>/dev/null && pwd -P) || _gate_error "falló la normalización interna de la ruta de despliegue"
  fi
  # Print a predicate value: awk exit failures are reserved for actual internal errors.
  locked=$(git -C "$cwd" worktree list --porcelain 2>/dev/null | awk -v t="$abs" -v r="$real" '
    /^worktree / { wt=$2 } /^locked/ { if (wt == t || wt == r) found=1 } END { print(found ? 1 : 0) }')
  [ "$locked" = 1 ]
}

# git worktree remove (incl. --force, which is the ONLY thing that bypasses a git-level lock) on a
# protected deploy path — the gate step `_is_protected_deploy_path` cannot rely on git's own lock
# refusal alone, since --force exists precisely to override it.
if echo "$cmd" | grep -Eq '(^|[[:space:];&|])git[[:space:]]+worktree[[:space:]]+remove([[:space:]]|$)'; then
  wt_args=$(printf '%s' "$cmd" | sed -E 's/.*(^|[;&|])[[:space:]]*git[[:space:]]+worktree[[:space:]]+remove[[:space:]]*//; s/[;&|].*$//')
  for tok in $wt_args; do
    case "$tok" in -*) continue ;; esac
    tok="${tok%\"}"; tok="${tok#\"}"; tok="${tok%\'}"; tok="${tok#\'}"
    if _is_protected_deploy_path "$tok"; then
      block "git worktree remove targets a live/locked deployment worktree ('$tok') — local-deployments/ hosts launchd-served always-on copies (DR-089) and a lock alone doesn't stop --force; if this worktree is genuinely done, ask the owner first (BL-0151)"
    fi
  done
fi

# ── Recursive deletes: ONE strict whitelist; everything else that looks like one is BLOCKED ──────────────
# Policy (owner 2026-11-12): agents may delete what they own (scratch/temp/research dirs, their linked git
# worktrees, regenerable build output) without asking the owner; nothing catastrophic may pass. Four review
# rounds showed that a shell parser in this hook keeps leaking (here-strings, comments, wrappers, `;` chains,
# control bytes, special variables, zsh `=word`), so the design is deliberately dumb:
#   1. DETECT on text: does the command look like a recursive delete at all? An rm word plus a recursive flag
#      ANYWHERE, find -delete / -exec rm, rm or unlink fed by xargs / a loop / eval / a nested shell, rsync
#      --delete, or an rm whose first argument is a variable. Read on the raw text AND on a copy with every
#      quote and backslash removed, so r''m, \rm, "rm" and $'rm' still count. No parsing, fail-closed.
#   2. If it does, ALLOW only when the WHOLE command matches this grammar, else BLOCK:
#        [cd ABS && ] rm [FLAG]... OPERAND... [ && rm [FLAG]... OPERAND... ]...
#      FLAG is one of -r -R -f -rf -fr -Rf -fR (before the operands). Every other token is
#      [A-Za-z0-9._/@+=-]+, bare or inside ONE plain "..." pair, with no `..` segment and no leading `-`
#      or `=`. The command may contain no other byte at all: no $, `, ', \, ~, glob, brace, ;, |, single &,
#      redirect, comment, newline, tab or control byte. So no variable, expansion or second command can exist.
#   3. Each operand is resolved (against the cd target, else the session cwd), following symlinks through its
#      deepest existing ancestor, and must land at depth >= 4 inside an allowed place: under
#      /tmp/claude-*/ (resolved physically), /private/var/folders/<a>/<b>/<c>/ or $TMPDIR/ (never a temp root itself), a
#      directory named node_modules .next dist build coverage .turbo, or the root of a LINKED (non-main,
#      unlocked) git worktree. It must never be or contain protected state (.pandacorp/,
#      factory/{ideas,memory,profile.md,portfolio.md}, BL-0035) or a live/locked deployment worktree (BL-0151).
# A linked worktree root is the one place the CONTAINS check is skipped: its .pandacorp/ and factory/ are
# checked-out copies, not the live state (the textual check still refuses a state path inside it).

_norm_path() { local IFS=/ c out=""; set -f; for c in $1; do case "$c" in ""|.) ;; ..) out="${out%/*}" ;; *) out="$out/$c" ;; esac; done; set +f; printf '%s' "${out:-/}"; }
_phys_path() { # resolve symlinks through the deepest EXISTING ancestor (macOS /tmp and /var are links into /private)
  local d="$1" rest="" r
  while [ "$d" != "/" ] && [ ! -d "$d" ]; do rest="/${d##*/}$rest"; d="${d%/*}"; [ -n "$d" ] || d="/"; done
  r=$(cd "$d" 2>/dev/null && pwd -P) || return 2
  if [ "$r" = "/" ]; then printf '%s' "${rest:-/}"; else printf '%s' "$r$rest"; fi
}
_depth() { local s="${1//[^\/]/}"; [ "$1" = "/" ] && { echo 0; return; }; echo "${#s}"; }
_contains_dir() { # $1 = directory to match, $2 = physical path to walk, including itself
  local parent="$1" child="$2"
  while [ -n "$child" ]; do
    [ "$parent" -ef "$child" ] && return 0
    [ "$child" = / ] && break
    child=${child%/*}
    child=${child:-/}
  done
  return 1
}
HOME_REAL=$(cd "$HOME" 2>/dev/null && pwd -P) || block "falló la normalización interna del directorio personal"
# The active temporary root is always protected. Only a real, deep, non-home
# TMPDIR can grant permissions for its children.
TMPDIR_ROOT=""
TMPDIR_REAL=""
if [ -d "${TMPDIR:-/tmp}" ]; then
  TMPDIR_ROOT=$(cd "${TMPDIR:-/tmp}" 2>/dev/null && pwd -P) || block "falló la normalización del directorio temporal"
fi
if [ -n "${TMPDIR:-}" ] && [ "$(_depth "$TMPDIR_ROOT")" -ge 4 ] && ! _contains_dir "$TMPDIR_ROOT" "$HOME_REAL"; then
  TMPDIR_REAL="$TMPDIR_ROOT"
fi

# Step 1: the detector. Separate greps (each line-independent), C locale so any control byte is a word boundary.
_RD_B='(^|[^A-Za-z0-9_])'; _RD_E='([^A-Za-z0-9_]|$)'
_rd_has() { printf '%s' "$1" | LC_ALL=C grep -Eq -- "$2"; }
# Words that contain "rm" but never run it, rewritten away for the detector only (applied to each copy on its own,
# so a form only one copy recognises stays detected): a whole `--rm` option word (docker run --rm), and the git
# subcommand `git rm` / `git -C <path> rm` (path literal or ONE plain variable, never a substitution). The git
# form is exempt only when it cannot lose uncommitted work: `--cached` (index only), or no -f/--force flag cluster
# and no expansion that could carry one (without force, git refuses to remove a file with local changes).
_rd_neutral() {
  LC_ALL=C sed -E \
    -e 's/(^|[[:space:]])--rm([[:space:]=]|$)/\1--x\2/g' \
    -e 's/(^|[^A-Za-z0-9_])git[[:space:]]+(-C[[:space:]]+([^[:space:];&|$`()<>{}]+|"?\$\{?[A-Za-z_][A-Za-z0-9_]*\}?"?)[[:space:]]+)?rm([[:space:]]|$)/\1GITRMCAND\4/g' \
    -e 's/GITRMCAND([^;&|]*[[:space:]]--cached)/GITSUBCMD\1/g' \
    -e 's/GITRMCAND([^;&|]*([[:space:]]-[A-Za-z]*f|[[:space:]]--f|[$`]))/ rm\1/g' \
    -e 's/GITRMCAND/GITSUBCMD/g'
}
_looks_like_recursive_delete() { # $1 = command text → 0 when it looks like a recursive delete
  local v raw norm joined bsnl=$'\\\n' rmw="${_RD_B}[gs]?rm${_RD_E}" unl="${_RD_B}(unlink|rmdir|shred)${_RD_E}"
  # The shell deletes backslash-newline before splitting words, even mid-word (r\<NL>m, fi\<NL>nd): join first.
  joined="${1//"$bsnl"/}"
  raw=$(printf '%s' "$joined" | _rd_neutral) || _gate_error "falló la normalización interna del borrado"
  norm=$(printf '%s' "$joined" | tr -d "\"'\\\\" | _rd_neutral) || _gate_error "falló la normalización interna del borrado"
  for v in "$raw" "$norm"; do
    if _rd_has "$v" "$rmw"; then
      _rd_has "$v" "${_RD_B}-[A-Za-z]*[rR]" && return 0                                  # -r/-R/-rf/--recursive anywhere
      _rd_has "$v" "${_RD_B}(xargs|do|eval|parallel)${_RD_E}" && return 0                 # rm fed by xargs, in a loop, eval'd
      _rd_has "$v" "${_RD_B}(sh|bash|zsh|dash|ksh)[[:space:]]+-[A-Za-z]*c|[|][[:space:]]*(sh|bash|zsh|dash|ksh)${_RD_E}|${_RD_B}(sh|bash|zsh|dash|ksh)[[:space:]]*<<" && return 0
      _rd_has "$v" "${_RD_B}[gs]?rm[[:space:]]+[\$\`]" && return 0                        # flags may come from a variable
      _rd_has "$v" "${_RD_B}-[^[:space:]]*[\$\`]" && return 0                             # a flag word built by an expansion: -$'r'f
    fi
    # A command word built by an expansion ($'\x72\x6d', "$RM") followed by a recursive or expanded flag.
    _rd_has "$v" "[\$\`][^;&|]*[[:space:]]-([A-Za-z]*[rR]|[^[:space:]]*[\$\`])" && return 0
    _rd_has "$v" "$unl" && _rd_has "$v" "${_RD_B}(xargs|do|parallel)${_RD_E}" && return 0   # unlink/rmdir loops
    if _rd_has "$v" "${_RD_B}find${_RD_E}"; then
      _rd_has "$v" "${_RD_B}-delete${_RD_E}" && return 0
      _rd_has "$v" "${_RD_B}-(exec|execdir|ok|okdir)${_RD_E}" && { _rd_has "$v" "$rmw" || _rd_has "$v" "$unl"; } && return 0
    fi
    _rd_has "$v" "${_RD_B}rsync${_RD_E}" && _rd_has "$v" "--del|--remove-source" && return 0
  done
  return 1
}

# Step 2: the whitelist grammar. Sets wl_ops (absolute, normalised, unresolved paths). 1 = not the grammar.
_wl_token() { # $1 = token → prints it without its optional "..." pair; fails unless it is a plain literal
  local t="$1"
  case "$t" in \"?*\") t="${t#\"}"; t="${t%\"}" ;; esac
  case "$t" in ""|*[!A-Za-z0-9._/@+=-]*|-*|=*) return 1 ;; esac
  case "/$t/" in */../*) return 1 ;; esac
  printf '%s' "$t"
}
wl_ops=()
_wl_parse() {
  local text="$1" base i n op ngroup
  local -a toks
  wl_ops=()
  # The whole command uses only these bytes; anything else (incl. newline, tab, any control or non-ASCII byte) is out.
  [ "$(printf '%s' "$text" | LC_ALL=C tr -d 'A-Za-z0-9._/@+= &"-' | wc -c | tr -d ' ')" = "0" ] || return 1
  case "$cwd" in /*) base="$cwd" ;; *) return 1 ;; esac
  read -ra toks <<< "$text" || _gate_error "falló el análisis interno de los argumentos de borrado"
  n=${#toks[@]}; i=0
  [ "$n" -ge 2 ] || return 1
  if [ "${toks[0]}" = "cd" ]; then
    [ "$n" -ge 5 ] || return 1
    op=$(_wl_token "${toks[1]}") || return 1
    case "$op" in /*) base="$op" ;; *) return 1 ;; esac
    [ "${toks[2]}" = "&&" ] || return 1
    i=3
  fi
  while :; do
    [ "${toks[$i]:-}" = "rm" ] || return 1
    i=$((i + 1))
    while [ "$i" -lt "$n" ]; do
      case "${toks[$i]}" in -r|-R|-f|-rf|-fr|-Rf|-fR) i=$((i + 1)) ;; *) break ;; esac
    done
    ngroup=0
    while [ "$i" -lt "$n" ] && [ "${toks[$i]}" != "&&" ]; do
      op=$(_wl_token "${toks[$i]}") || return 1
      case "$op" in /*) ;; *) op="$base/$op" ;; esac
      wl_ops+=("$(_norm_path "$op")")
      ngroup=$((ngroup + 1)); i=$((i + 1))
    done
    [ "$ngroup" -ge 1 ] || return 1
    [ "$i" -lt "$n" ] || return 0
    i=$((i + 1))                                   # the && ; a trailing && has no rm after it and fails above
  done
}

# Step 3: where each operand really lands.
_wl_linked_worktree() { # $1 = physical dir → 0 = root of a linked unlocked worktree, 2 = linked but locked, 1 = no
  local p="$1" line phys listing idx=0 cur=0 hit=0 locked=0
  [ -d "$p" ] && [ -f "$p/.git" ] || return 1
  listing=$(git -C "$p" worktree list --porcelain 2>/dev/null) || _gate_error "falló la consulta interna de worktrees"
  while IFS= read -r line; do
    case "$line" in
      "worktree "*)
        idx=$((idx + 1)); cur=0
        # Git lists stale/prunable entries too. An absent directory cannot match this existing
        # operand; skip it without treating it as a failed normalization of a live worktree.
        [ -d "${line#worktree }" ] || continue
        phys=$(cd "${line#worktree }" 2>/dev/null && pwd -P) || _gate_error "falló la normalización interna de la ruta del worktree"
        # The first entry is always the MAIN worktree, which is never deletable this way.
        [ "$idx" -gt 1 ] && [ "$phys" = "$p" ] && { cur=1; hit=1; } ;;
      locked*) [ "$cur" = 1 ] && locked=1 ;;
    esac
  done <<< "$listing"
  [ "$hit" = 1 ] || return 1
  [ "$locked" = 0 ] || return 2
  return 0
}
wl_reason=""
_wl_verdict() { # $1 = absolute normalised operand → sets wl_reason (empty = allowed)
  local abs="$1" r lower depth wt ok=0
  wl_reason=""
  r=$(_phys_path "$abs") || _gate_error "falló la normalización interna de la ruta de borrado"
  # Protected state is reported first so its refusal names the real reason on any temp depth.
  lower=$(printf '%s' "$r" | tr '[:upper:]' '[:lower:]')
  case "$lower" in
    *"/.pandacorp"|*"/.pandacorp/"*|*/factory/ideas|*/factory/ideas/*|*/factory/memory|*/factory/memory/*|*/factory/profile.md|*/factory/portfolio.md)
      wl_reason="'$r' is protected Pandacorp state (.pandacorp/, factory/{ideas,memory,profile,portfolio}): it has no git history; archive/move it or ask the owner (BL-0035)"; return ;;
  esac
  depth=$(_depth "$r")
  [ "$depth" -ge 4 ] || { wl_reason="'$r' is too shallow (depth $depth, the minimum is 4)"; return; }
  # Compare directory identity so filesystem aliases of the root or a parent also block.
  if _contains_dir "$r" "$TMPDIR_ROOT"; then
    wl_reason="'$r' is or contains the active temporary directory root"; return
  fi
  if _is_protected_deploy_path "$abs" || _is_protected_deploy_path "$r"; then
    wl_reason="'$r' is a live/locked deployment worktree (DR-089): use 'git worktree remove' only if the owner agrees (BL-0151)"; return
  fi
  if _wl_linked_worktree "$r"; then wt=0; else wt=$?; fi
  [ "$wt" != 2 ] || { wl_reason="'$r' is a LOCKED git worktree: someone pinned it on purpose, ask the owner"; return; }
  [ "$wt" != 0 ] || return 0
  # Require project, session and scratch components below claude-* on every platform.
  case "$r" in "$SYSTEM_TMP"/claude-*/?*) [ "$depth" -ge "$CLAUDE_SCRATCH_DEPTH" ] && ok=1 ;; esac
  case "$r" in /private/var/folders/*) [ "$depth" -ge 7 ] && ok=1 ;; esac
  [ -n "$TMPDIR_REAL" ] && case "$r" in "$TMPDIR_REAL"/?*) ok=1 ;; esac
  # Regenerable output: node_modules/.next by name; the generic names only next to a package.json, so a folder
  # that merely happens to be called build/dist/out (~/Documents/build) is never deletable by name.
  case "${r##*/}" in
    node_modules|.next) ok=1 ;;
    dist|build|coverage|.turbo|test-results|playwright-report|.vite|.cache|out) [ -f "${r%/*}/package.json" ] && ok=1 ;;
  esac
  [ "$ok" = 1 ] || { wl_reason="'$r' is not a scratch/temp dir, a linked git worktree root, node_modules/.next, or build output (dist build coverage .turbo test-results playwright-report .vite .cache out) next to a package.json"; return; }
  if _protected_under "$r"; then
    wl_reason="'$r' contains protected Pandacorp state (.pandacorp/ or factory/{ideas,memory}): archive/move it or ask the owner (BL-0035)"
  fi
}

# Exempt only complete literal text writes from recursive-delete DETECTION. Other policy checks
# still inspect the raw command (e.g. a force-push canary). Never eval/source/execute the input.
rm_view="$cmd"
_literal_write_view() {
  local file="([A-Za-z0-9._/~@+=,:-]+|'[A-Za-z0-9._/ ~@+=,:-]+')"
  local delim="(<<-?)[[:blank:]]*(['\"])([A-Za-z_][A-Za-z0-9_]*)(['\"])"
  local re first rest op word line found=0 target redirect
  # printf/echo: every argument is a single-quoted literal, followed by exactly one file redirect.
  # $, backticks and backslashes INSIDE those quotes are data; outside them no expansion can match.
  re="^(printf|echo)([[:blank:]]+'[^']*')+[[:blank:]]+(>>?)[[:blank:]]*${file}[[:blank:]]*\$"
  if [[ "$cmd" != *$'\n'* && "$cmd" != *$'\r'* && $cmd =~ $re ]]; then
    redirect="${BASH_REMATCH[3]}"; target="${BASH_REMATCH[4]}"
  else
    first="${cmd%%$'\n'*}"; [ "$first" != "$cmd" ] || return 1
    rest="${cmd#*$'\n'}"
    re="^cat[[:blank:]]+(>>?)[[:blank:]]*${file}[[:blank:]]+${delim}[[:blank:]]*\$"
    if [[ $first =~ $re ]]; then
      redirect="${BASH_REMATCH[1]}"; target="${BASH_REMATCH[2]}"
      op="${BASH_REMATCH[3]}"; word="${BASH_REMATCH[5]}"
      [ "${BASH_REMATCH[4]}" = "${BASH_REMATCH[6]}" ] || return 1
    else
      re="^cat[[:blank:]]+${delim}[[:blank:]]+(>>?)[[:blank:]]*${file}[[:blank:]]*\$"
      [[ $first =~ $re ]] || return 1
      op="${BASH_REMATCH[1]}"; word="${BASH_REMATCH[3]}"
      [ "${BASH_REMATCH[2]}" = "${BASH_REMATCH[4]}" ] || return 1
      redirect="${BASH_REMATCH[5]}"; target="${BASH_REMATCH[6]}"
    fi
    while IFS= read -r line; do
      if [ "$found" = 1 ]; then
        case "$line" in *[!$' \t']*) return 1 ;; esac
        continue
      fi
      [ "$op" = "<<-" ] && line="${line#"${line%%[!$'\t']*}"}"
      [ "$line" = "$word" ] && found=1
    done <<< "$rest"
    [ "$found" = 1 ] || return 1
  fi
  # Quoted redirect targets are stripped by the legacy redirect heuristic below. Check them here
  # too, so the literal-write exemption never permits truncation of existing protected state.
  target=$(_unquote "$target") || block "falló la normalización interna del destino literal"
  local abs="$target"
  case "$abs" in /*) ;; "~/"*) abs="$HOME/${abs#\~/}" ;; *) abs="$cwd/$abs" ;; esac
  if [ "$redirect" = ">" ] && [ -e "$abs" ] && _protected_under "$target"; then
    block "la escritura literal trunca el estado protegido de Pandacorp: '$target'"
  fi
  rm_view="literal text write"
}
_literal_write_view || true

RD_HINT="Allowed without asking: 'rm -rf <literal path>...' or 'cd /abs/dir && rm -rf <name>...' (only && between rm commands; no variables, globs, ~, .., ;, |, newlines or wrappers), aimed at a session scratch/temp dir (/tmp/claude-*/<project>/<session>/..., \$TMPDIR/...), a linked git worktree root, node_modules/.next, or build output next to a package.json. Run any follow-up (pnpm install, build...) as a SEPARATE command. For tracked files use 'git rm -r <path>' (recoverable from git). Anything else: ask the owner to run it"
if _looks_like_recursive_delete "$rm_view"; then
  _wl_parse "$cmd" || block "recursive delete in a form this gate does not verify (find -delete, xargs, loops, nested shells, rsync --delete, variables, globs, ; or newline chains...). $RD_HINT"
  SYSTEM_TMP=$(cd /tmp && pwd -P) || block "falló la normalización del directorio temporal del sistema"
  CLAUDE_SCRATCH_DEPTH=$(( $(_depth "$SYSTEM_TMP") + 4 ))
  for op in "${wl_ops[@]}"; do
    _wl_verdict "$op"
    [ -z "$wl_reason" ] || block "recursive delete refused: $wl_reason. $RD_HINT"
  done
fi

# git clean with an ignored-files flag, either case: -x (ignored + untracked) OR -X (ignored ONLY,
# which targets PRECISELY the gitignored .pandacorp layer). Case-insensitive per WS-A F2.
if echo "$git_cmd" | grep -Eq '(^|[[:space:];&|])git[[:space:]]+clean[[:space:]][^;&|]*-[a-zA-Z]*[xX]'; then
  block "git clean -x/-X removes gitignored files — the .pandacorp state layer (inbox/comms) would be lost with no git history; use plain 'git clean -fd' (keeps ignored) or ask the owner (BL-0035)"
fi

# Redirect-truncation of a protected state file (`: > f`, `cat /dev/null > f`, `cmd > f`): a single
# `>` (not `>>`) truncates an append-only, historyless owner-state file to zero — the same BL-0035
# loss class as a delete (WS-A F3). Test each single-`>` redirect target against the protected set.
#
# BL-0120: strip quoted regions FIRST — a `>` inside a single/double-quoted string (e.g. a commit
# trailer `"...<noreply@host.com>"`) is text, not a shell redirect operator, and must never feed the
# extraction below. Naive quote-stripping (this is a heuristic gate, not a shell parser) is enough:
# it eliminates the false-positive class without touching the real-redirect detection.
unquoted_cmd=$(printf '%s' "$cmd" | sed -E "s/\"[^\"]*\"//g; s/'[^']*'//g")
redirs=$(printf '%s' "$unquoted_cmd" | { grep -oE '[^>]>[[:space:]]*[^[:space:]<>|;&]+' || [ "$?" = 1 ]; } | sed -E 's/^[^>]>[[:space:]]*//')
for tok in $redirs; do
  tok="${tok%\"}"; tok="${tok#\"}"; tok="${tok%\'}"; tok="${tok#\'}"
  # An empty token is an extraction artifact (e.g. a trailing quote left over), never a real redirect
  # target — do NOT let it fall into _protected_under's "" case, which returns true (BL-0120).
  [ -n "$tok" ] || continue
  # BL-0167: a bare "." or ".." is never a genuine single-file truncation target (the shell refuses to
  # open a directory for writing) — the only way the extractor captures one is as an artifact of
  # adjacent NON-redirect text that happens to contain "> .."/"> ." (a git-range placeholder written
  # as "<base>..<head>", an ellipsis, …). This bit real: `unquoted_cmd`'s quote-stripping above is
  # line-based (`sed -E "s/\"[^\"]*\"//g"` matches a pair on ONE line), so a multi-line
  # `-m "$(cat <<'EOF' … EOF)"` heredoc commit body — the very form this repo's own git workflow
  # uses — never gets its middle lines stripped: whatever text sits on those lines feeds the
  # extraction verbatim. Left unfiltered, the captured ".." resolves via _protected_under's
  # directory-contains-.pandacorp fallback for almost any Pandacorp cwd, false-positiving the whole
  # command. Skipping it costs nothing: `cmd > .` / `cmd > ..` was never a meaningful protection —
  # the shell errors on it at runtime regardless.
  case "$tok" in .|..) continue ;; esac
  # BL-0158: a `>` only TRUNCATES a file that already has content — creating a BRAND-NEW file (e.g. a
  # new card under .pandacorp/inbox/changes/, the change-queue mechanism's own routine write target)
  # is not a truncation and must not be blocked just because the path resembles a protected one.
  # Resolve the operand the same way _protected_under does and skip when nothing exists there yet;
  # truncating an EXISTING protected file (a card overwritten in place, a done/ archive entry,
  # decisions.md, …) is still blocked below — this only widens what counts as "not a truncation".
  case "$tok" in
    /*) abs_tok="$tok" ;;
    "~/"*) abs_tok="$HOME/${tok#\~/}" ;;
    *) abs_tok="$cwd/$tok" ;;
  esac
  [ -e "${abs_tok%/}" ] || continue
  if _protected_under "$tok"; then
    block "redirect '> $tok' truncates a protected Pandacorp state path to zero — this append-only layer has no git history; never reset it in place, archive/move instead or ask the owner (BL-0035)"
  fi
done

# git stash drop/clear is unrecoverable (dropped stashes have no reflog entry).
echo "$git_cmd" | grep -Eq '(^|[[:space:];&|])git[[:space:]]+stash[[:space:]]+(drop|clear)' && block "git stash drop/clear is unrecoverable — confirm with the owner before discarding a stash"

echo "$git_cmd" | grep -Eq 'git push.*(--force|-f)([^-]|$)' && block "force push (constitution §11)"
echo "$git_cmd" | grep -Eq 'git (branch|push).*(-D|--delete).*(main|master)' && block "deleting main branch"
echo "$cmd" | grep -Eq '(^|[[:space:];&|])gh repo delete' && block "repo deletion requires the owner (DR-007)"

# Hard reset: allow ONLY the engine's sanctioned recovery form — an explicit hex SHA target
# (`git reset --hard <sha>`, the DR-065/DR-067 restore-to-last_green_sha path, which the engine
# precedes with a merge-base ancestry check). Everything else (bare, HEAD~N, a branch/remote ref)
# stays blocked: those are the destructive human-mistake forms. (audit-20 owner decision 1 — the old
# blanket block made the engine's own overnight recovery un-executable.)
if echo "$git_cmd" | grep -Eq 'git reset --hard'; then
  echo "$git_cmd" | grep -Eq 'git reset --hard[[:space:]]+[0-9a-f]{7,40}([[:space:]]|$)' \
    || block "hard reset discards work — only 'git reset --hard <explicit-sha>' (the last_green_sha recovery, DR-067) is allowed; anything else: justify and ask"
fi

# ── BL-0223: host-wide kills of dev/prod servers ─────────────────────────────────────────────────────
# Incident (proposal 41, bench FM-10): an FRD-gate reviewer stopped its ad-hoc `pnpm start` with a host-wide
# `pkill -f "next start"`; pkill matches the command line of EVERY process on the machine, so an unrelated
# `next start` (the benchmark oracle, a parallel session's preview, Mission Control itself) died with it.
# The same blast radius comes from `killall`, from `lsof -ti :<port> | xargs kill` on a port the agent did not
# bind, and from any pid list built by pattern (pgrep/ps|grep|awk) and fed to kill. A kill is allowed only when
# scoped to a PID or process group the agent started itself: `kill <PID>`, `kill -- -<PGID>`, `pkill -P <PID>`
# (children of its own PID) — which `.pandacorp/serve-once.sh` does by construction. Heuristic, command-position
# only (never prose in a commit message or an echo'd sentence); the lines are split on separators, pipes kept.
SERVER_KILL_TARGETS='(^|[^a-z0-9])(next|node|nodejs|vite|playwright|pnpm|npm|npx|tsx)([^a-z0-9]|$)'
SERVER_KILL_HINT="start the server with 'bash .pandacorp/serve-once.sh -- <cmd>' (ephemeral port, own process group, killed exactly on exit) or record its PID (\$!) and stop only that: kill <PID> / kill -- -<PGID> / pkill -P <PID>"
srv_disc=0
server_segments=$(printf '%s\n' "$cmd" | awk '{ gsub(/&&|\|\||[;&]/, "\n"); gsub(/\|/, "\n@@PIPE@@"); print }')
while IFS= read -r seg; do
  srv_pipe=0
  case "$seg" in '@@PIPE@@'*) srv_pipe=1; seg="${seg#@@PIPE@@}" ;; esac
  [ "$srv_pipe" = 1 ] || srv_disc=0
  read -ra toks <<< "$seg" || _gate_error "falló el análisis interno de los argumentos"
  n=${#toks[@]}; srv_cmd=""; srv_ci=-1
  for ((k = 0; k < n; k++)); do
    tk="${toks[$k]#[({]}"
    case "$tk" in
      then|do|else|'!'|time|command|exec|sudo|nohup|env|'') continue ;;
      -*) continue ;;
      [A-Za-z_]*=*) continue ;;
      *) srv_cmd="${tk##*/}"; srv_ci=$k; break ;;
    esac
  done
  [ "$srv_ci" -ge 0 ] || continue
  srv_args=("${toks[@]:$((srv_ci + 1))}")
  srv_own_children=0
  for a in "${srv_args[@]}"; do case "$a" in -P|--parent|-P[0-9\$]*) srv_own_children=1 ;; esac; done
  case "$srv_cmd" in
    pkill|killall)
      [ "$srv_own_children" = 1 ] && continue
      pat=""
      for a in "${srv_args[@]}"; do case "$a" in -*) ;; *) pat="$pat $a" ;; esac; done
      pat=$(printf '%s' "$pat" | tr '[:upper:]' '[:lower:]')
      if printf '%s' "$pat" | grep -Eq "$SERVER_KILL_TARGETS"; then
        block "'$srv_cmd$pat' is a HOST-WIDE kill by pattern: it terminates every matching server on the machine (the owner's other projects, parallel sessions, a benchmark oracle, Mission Control), not just yours — $SERVER_KILL_HINT (BL-0223)"
      fi ;;
    kill)
      if [ "$srv_own_children" = 0 ] && printf '%s' "$seg" | grep -Eq '(\$\(|`)[[:space:]]*(lsof|pgrep|pidof)([[:space:]]|$)'; then
        block "kill of a pid list found by port/pattern (lsof/pgrep) can hit servers you did not start — $SERVER_KILL_HINT (BL-0223)"
      fi ;;
    xargs)
      kill_arg=0
      for a in "${srv_args[@]}"; do [ "$a" = "kill" ] && kill_arg=1; done
      if [ "$kill_arg" = 1 ] && [ "$srv_disc" = 1 ]; then
        block "'| xargs kill' on a pid list found by port/pattern (lsof/pgrep/ps|grep) can hit servers you did not start — $SERVER_KILL_HINT (BL-0223)"
      fi ;;
    fuser)
      for a in "${srv_args[@]}"; do
        case "$a" in -k*|-[a-zA-Z]*k*) block "fuser -k kills whatever holds the port, including servers you did not start — $SERVER_KILL_HINT (BL-0223)" ;; esac
      done ;;
    lsof|pgrep|pidof|ps|grep|awk|netstat|ss)
      [ "$srv_own_children" = 1 ] || srv_disc=1 ;;
  esac
done <<< "$server_segments"

# Production deploys are behind the DR-004 HUMAN GATE — mechanically, not just in prose (audit-20 P1-5;
# infra.md says human gates ship as hard rules, this is that rule). The agent presents the summary and
# the OWNER approves; only after explicit approval in the conversation does the deploy run (re-running
# the exact command after the owner's OK is the approved path — the block message says so).
echo "$cmd" | grep -Eq '(^|[[:space:];&|])vercel( .*)? (--prod|deploy .*--prod)' && block "production deploy = human gate (DR-004): present staging + costs, get the owner's explicit OK first"

# DR-138 / INFRA-7: Vercel deploys come ONLY from GitHub: the Git integration by default (a push to
# `main` = production, a push to any other branch = preview) or, under DR-166 T1 / INFRA-15, the
# owner-dispatched deploy workflow, which runs the Vercel CLI on a GitHub runner (gated below). A CLI upload (`vercel`, `vercel deploy`, `vercel redeploy`,
# with or without --prod) is never the path, owner OK or not — setup subcommands (link, env, git
# connect, project, domains, logs, rollback) and --version/--help stay allowed.
while IFS= read -r seg; do
  set -f; set -- $seg; set +f
  # the command word only (after VAR=val prefixes and a package-runner launcher), never an argument
  while [ $# -gt 0 ]; do
    case "$1" in *=*|npx|bunx|yarn|pnpm|dlx|exec) shift ;; *) break ;; esac
  done
  [ "${1:-}" = "vercel" ] || continue
  shift
  sub=""
  for t in "$@"; do
    case "$t" in -v|--version|-h|--help) sub="info"; break ;; -*) ;; *) sub="$t"; break ;; esac
  done
  case "$sub" in
    ""|deploy|redeploy) block "manual Vercel deploy is forbidden (DR-138): deploys run only from GitHub — the Git integration (push to a non-main branch for a preview; production is a merge/push to main) or, under DR-166 T1, the owner-dispatched deploy workflow; production only on the owner's explicit order once launched" ;;
  esac
done <<< "$gate_segments"

# DR-138 / INFRA-8: once a project is LAUNCHED externally (status.yaml `phase: release` and a
# deploy_target other than `internal`; a missing deploy_target counts as external, fail-safe), GitHub
# `main` IS production — Vercel ships every push to it (under DR-166 T1 it is the only deploy source). Publishing to main therefore needs the owner's
# explicit order in chat; the agent then re-runs the push prefixed with PANDACORP_OWNER_RELEASE_OK=1.
# Pre-launch projects, internal tools and the factory are unaffected.
launched_status=""
for d in "$scope_root" "$cwd"; do [ -f "$d/.pandacorp/status.yaml" ] && { launched_status="$d/.pandacorp/status.yaml"; break; }; done
if [ -n "$launched_status" ] \
   && grep -Eq '^phase:[[:space:]]*release([[:space:]]|#|$)' "$launched_status" \
   && ! grep -Eq '^deploy_target:[[:space:]]*internal([[:space:]]|#|$)' "$launched_status" \
   && ! printf '%s' "$cmd" | grep -q 'PANDACORP_OWNER_RELEASE_OK=1'; then
  cur_branch=$(git -C "$cwd" rev-parse --abbrev-ref HEAD 2>/dev/null || echo "")
  while IFS= read -r seg; do
    set -f; set -- $seg; set +f
    while [ $# -gt 1 ] && ! { [ "$1" = "git" ] && [ "$2" = "push" ]; }; do shift; done
    [ $# -gt 1 ] && [ "$1" = "git" ] && [ "$2" = "push" ] || continue
    shift 2
    remote=""; refs=""; all=0
    for t in "$@"; do
      case "$t" in
        --all|--mirror) all=1 ;;
        -*) ;;
        *) if [ -z "$remote" ]; then remote="$t"; else refs="$refs $t"; fi ;;
      esac
    done
    to_main=$all
    if [ -z "${refs// /}" ]; then
      [ "$cur_branch" = "main" ] && to_main=1
    else
      for r in $refs; do
        r="${r#+}"; dst="${r##*:}"
        [ "$r" = "HEAD" ] && [ "$cur_branch" = "main" ] && dst="main"
        case "$dst" in main|refs/heads/main) to_main=1 ;; esac
      done
    fi
    [ "$to_main" = 1 ] && block "this project is LAUNCHED: GitHub main is production (Vercel deploys every push to it, or under DR-166 T1 it is the only source of the owner-dispatched deploy; DR-138). Push your branch for a preview instead; publish to main only after the owner's explicit order in chat, then re-run prefixed with PANDACORP_OWNER_RELEASE_OK=1"
  done <<< "$gate_segments"
fi

# DR-166 T1 / INFRA-15: a project on manual production deploys ships by dispatching its deploy
# workflow (`pnpm deploy:prod` → `scripts/deploy/deploy-production.sh` → `gh workflow run
# deploy-production.yml`). That dispatch IS the production release, so an agent runs it only on the
# owner's explicit order, re-run with the same PANDACORP_OWNER_RELEASE_OK=1 prefix as a push to main
# (DR-004). Like the Vercel rule above, only the COMMAND word of each segment counts (after VAR=val
# prefixes and env/command/exec wrappers), never a word inside prose such as a commit message.
# `--dry-run` anywhere in the segment stays allowed (it only prints the release). The owner's own
# terminal is unaffected.
_t1_block() { block "production deploy = human gate (DR-004, DR-166 T1): $1 dispatches the production deploy of origin/main. Get the owner's explicit order in chat, then re-run prefixed with PANDACORP_OWNER_RELEASE_OK=1 (--dry-run stays allowed)"; }
if ! printf '%s' "$cmd" | grep -q 'PANDACORP_OWNER_RELEASE_OK=1'; then
  while IFS= read -r seg; do
    set -f; set -- $seg; set +f
    while [ $# -gt 0 ]; do
      case "$1" in *=*|env|command|exec|sudo|time|nohup) shift ;; *) break ;; esac
    done
    [ $# -gt 0 ] || continue
    rest_lc=$(printf '%s ' "$@" | tr '[:upper:]' '[:lower:]' | tr -d "\"'")
    case " $rest_lc " in *" --dry-run "*) continue ;; esac
    word="$(_unquote "$1")"
    case "$word" in
      pnpm|npm|yarn|bun)
        shift; [ "${1:-}" = "run" ] && shift
        [ "$(_unquote "${1:-}")" = "deploy:prod" ] && _t1_block "deploy:prod" ;;
      bash|sh|zsh)
        shift
        while [ $# -gt 0 ]; do case "$1" in -*) shift ;; *) break ;; esac; done
        case "$(_unquote "${1:-}")" in *deploy-production.sh) _t1_block "deploy-production.sh" ;; esac ;;
      *deploy-production.sh) _t1_block "deploy-production.sh" ;;
      gh)
        case "$rest_lc" in
          "gh workflow run "*)
            printf '%s' "${rest_lc#gh workflow run }" | grep -Eq '(^| )[^ ]*deploy[-_ ]?prod' \
              && _t1_block "gh workflow run <deploy-production>" ;;
          "gh api "*)
            printf '%s' "$rest_lc" | grep -Eq 'actions/workflows/[^/ ]*deploy[^/ ]*/dispatches' \
              && _t1_block "the deploy workflow dispatch API" ;;
        esac ;;
    esac
  done <<< "$gate_segments"
fi

echo "$cmd" | grep -Eq '(^|[[:space:];&|])(flyctl|fly) deploy' && block "production deploy = human gate (DR-004): get the owner's explicit OK first"
echo "$cmd" | grep -Eq '(^|[[:space:];&|])railway (up|deploy)' && block "production deploy = human gate (DR-004): get the owner's explicit OK first"
echo "$cmd" | grep -Eq '(^|[[:space:];&|])wrangler (deploy|publish)' && block "production deploy = human gate (DR-004): get the owner's explicit OK first"

exit 0
