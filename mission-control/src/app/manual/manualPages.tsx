"use client";

/**
 * app/manual/manualPages.tsx : FRD-08 Manual page registry (the faithful readers)
 *
 * Maps a Manual page `slug` → a React render function that reproduces the
 * prototype's corresponding page (index.html `manualLanding()`,
 * `manualQuickstart()`, `manualGuide()`, `docPage()`), composing the shared
 * primitives (DocH, Panel, CmdRow, Chip, ItemSlot) and the concept diagrams.
 *
 * Why a registry (not raw markdown): the prototype renders each page as composed
 * UI (cards, numbered steps, inline diagrams), which raw react-markdown can't
 * reproduce. DocReader looks up the slug here; an unmapped slug falls back to the
 * markdown reader (so authored pages without a bespoke layout still render).
 *
 * Design rules (FRD-13 / AGENTS.md): tokens only, light+dark first-class, Spanish
 * copy, meaning never by color alone.
 *
 * Traceability: CMP-08-readers → AC-08-002.3 (each Diátaxis page kind renders).
 */

import type React from "react";
import { Card } from "@/components/core/Card/Card";
import { Chip } from "@/components/core/Chip/Chip";
import { CountPill } from "@/components/core/Chip/CountPill";
import type { Tone } from "@/components/core/Chip/vocabulary";
import { CmdRow } from "@/components/core/CmdRow/CmdRow";
import { Icon } from "@/components/core/Icon/Icon";
import type { IconName } from "@/components/core/Icon/iconData";
import { ArchDiagram } from "@/components/modules/manual-diagrams/ArchDiagram";
import { DownArrow, IconRow } from "@/components/modules/manual-diagrams/atoms";
import { ChannelsDiagram } from "@/components/modules/manual-diagrams/ChannelsDiagram";
import { CockpitDataDiagram } from "@/components/modules/manual-diagrams/CockpitDataDiagram";
import { DocH } from "@/components/modules/manual-diagrams/DocH";
import { HooksDiagram } from "@/components/modules/manual-diagrams/HooksDiagram";
import { ModificationGuide } from "@/components/modules/manual-diagrams/ModificationGuide";
import { MultiRuntimeDiagram } from "@/components/modules/manual-diagrams/MultiRuntimeDiagram";
import { PipelineDiagram } from "@/components/modules/manual-diagrams/PipelineDiagram";
import {
  B,
  Body,
  ChipFlow,
  Code,
  Divider,
  Lead,
  NotePanel,
  Ul,
} from "@/components/modules/manual-diagrams/prose";
import { RuntimeComparison } from "@/components/modules/manual-diagrams/RuntimeComparison";
import { SelfLearningLoop } from "@/components/modules/manual-diagrams/SelfLearningLoop";
import { SnapshotMini } from "@/components/modules/manual-diagrams/SnapshotMini";
import { SourceOfTruthMap } from "@/components/modules/manual-diagrams/SourceOfTruthMap";
import { StacksTable } from "@/components/modules/manual-diagrams/StacksTable";
import { StateTable } from "@/components/modules/manual-diagrams/StateTable";
import { TeamBios, TeamDiagram } from "@/components/modules/manual-diagrams/TeamDiagram";
import { VaultDiagram } from "@/components/modules/manual-diagrams/VaultDiagram";
import { WorkflowShapeDiagram } from "@/components/modules/manual-diagrams/WorkflowShapeDiagram";
import { ArquitecturaDetail } from "./_components/ArquitecturaDetail";
import { CockpitDetail } from "./_components/CockpitDetail";
import { DesatendidaDetail } from "./_components/DesatendidaDetail";
import { EmpezarNext, EmpezarPrereqs } from "./_components/EmpezarDetail";
import { EstadoDetail } from "./_components/EstadoDetail";
import { EstandaresDetail } from "./_components/EstandaresDetail";
import { FeedbackDetail } from "./_components/FeedbackDetail";
import { HooksDetail } from "./_components/HooksDetail";
import { ManualLink } from "./_components/ManualLink";
import { PipelineDetail } from "./_components/PipelineDetail";
import { PluginDetail } from "./_components/PluginDetail";
import { QueEsDetail } from "./_components/QueEsDetail";
import { StacksDetail } from "./_components/StacksDetail";

// ---------------------------------------------------------------------------
// Shared building blocks for the page bodies
// ---------------------------------------------------------------------------

const RIGHT_ARROW = (
  <span aria-hidden="true" style={{ color: "var(--text-3)" }}>
    <Icon name="arrow" size="sm" />
  </span>
);

/** A numbered quickstart step (rpgpanel + accent itemslot number + body + cmd). */
function QuickStep({
  n,
  title,
  body,
  cmd,
}: {
  n: number;
  title: React.ReactNode;
  body: React.ReactNode;
  cmd?: string;
}): React.JSX.Element {
  return (
    <div style={{ marginBottom: "10px" }}>
      <Card>
        <div style={{ display: "flex", gap: "11px", alignItems: "flex-start" }}>
          <CountPill count={n} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--text)" }}>{title}</div>
            <div
              style={{
                fontSize: "13px",
                color: "var(--text-2)",
                lineHeight: 1.55,
                marginTop: "3px",
              }}
            >
              {body}
            </div>
            {cmd != null && (
              <div style={{ marginTop: "6px" }}>
                <CmdRow command={cmd} />
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

/** A numbered guide step row (the prototype `guiaDoc` step list inside a Panel). */
function GuideStep({
  n,
  isFirst,
  children,
}: {
  n: number;
  isFirst: boolean;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        gap: "11px",
        alignItems: "flex-start",
        padding: "9px 0",
        borderTop: isFirst ? undefined : "1px solid var(--line)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--violet)",
          fontSize: "13px",
          flex: "0 0 auto",
          width: "16px",
          textAlign: "right",
        }}
      >
        {n}
      </span>
      <div
        style={{
          fontSize: "13px",
          color: "var(--text)",
          lineHeight: 1.55,
          flex: 1,
          minWidth: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Render a full guide page: DocH + intro + Panel(steps) + optional tip + extra. */
function GuidePage({
  title,
  intro,
  steps,
  tip,
  extraCmd,
}: {
  title: string;
  intro: React.ReactNode;
  steps: readonly React.ReactNode[];
  tip?: React.ReactNode;
  extraCmd?: string;
}): React.JSX.Element {
  return (
    <>
      <DocH title={title} level={2} />
      {intro != null && <Lead>{intro}</Lead>}
      <Card>
        {steps.map((step, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static authored step list, stable order
          <GuideStep key={i} n={i + 1} isFirst={i === 0}>
            {step}
          </GuideStep>
        ))}
      </Card>
      {tip != null && (
        <NotePanel icon="bulb" iconColor="var(--amber)">
          {tip}
        </NotePanel>
      )}
      {extraCmd != null && (
        <div style={{ marginTop: "10px" }}>
          <CmdRow command={extraCmd} />
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// TUTORIAL pages
// ---------------------------------------------------------------------------

const LANDING_FEATURES: readonly { icon: IconName; title: string; body: string }[] = [
  {
    icon: "eye",
    title: "Solo-lectura",
    body: "nunca llama a Claude : lee archivos; la ejecución ocurre en tu runtime autorizado",
  },
  {
    icon: "map",
    title: "Estado en vivo",
    body: "ideas, proyectos, work orders y los agentes trabajando en Mission Control",
  },
  {
    icon: "terminal",
    title: "Te da el comando",
    body: "copias, pegas en Claude Code, vuelves y el estado ya avanzó",
  },
] as const;

function ManualLanding(): React.JSX.Element {
  return (
    <>
      <DocH title="Qué es Pandacorp" level={2} />
      <Card>
        <Body size="15px" margin="0 0 8px">
          Operas una <B weight={600}>fábrica de software hecha 100% con IA</B>. Tú traes ideas o
          problemas; un equipo de agentes los investiga, documenta, diseña, arquitecta y construye
          como apps reales : con intervención humana mínima.
        </Body>
        <p
          style={{
            fontSize: "13px",
            color: "var(--text-2)",
            lineHeight: 1.6,
            margin: "0 0 14px",
          }}
        >
          <B weight={600}>Pandacorp (Mission Control) es el tablero de mando:</B> te muestra el
          estado de todo y te dice exactamente <B weight={600}>qué comando pegar en Claude Code</B>{" "}
          para avanzar. Operar una fábrica así por terminal es árido; esto lo vuelve legible y hasta
          divertido.
        </p>
        {/* Feature cards */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "0 0 16px" }}>
          {LANDING_FEATURES.map((f) => (
            <Card key={f.title}>
              <div style={{ minWidth: "165px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--text)",
                  }}
                >
                  <span aria-hidden="true" style={{ fontSize: "15px", color: "var(--violet)" }}>
                    <Icon name={f.icon} size="sm" />
                  </span>{" "}
                  {f.title}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-2)",
                    marginTop: "4px",
                    lineHeight: 1.45,
                  }}
                >
                  {f.body}
                </div>
              </div>
            </Card>
          ))}
        </div>
        {/* Pipeline */}
        <div
          style={{
            fontSize: "13px",
            fontWeight: 600,
            margin: "2px 0 8px",
            color: "var(--text)",
          }}
        >
          <span
            aria-hidden="true"
            style={{ fontSize: "14px", verticalAlign: "-2px", color: "var(--violet)" }}
          >
            <Icon name="branch" size="sm" />
          </span>{" "}
          El recorrido de una idea
        </div>
        <PipelineDiagram />
      </Card>
      {/* Tour CTA */}
      <NotePanel icon="arrow" iconColor="var(--violet)">
        <B weight={600}>¿Primera vez? Haz el tour.</B> Sigue UNA idea de punta a punta en ~5 min y
        mira a tu party construir : está en <B weight={600}>Empieza aquí → Cómo empezar</B>.
      </NotePanel>
    </>
  );
}

function ManualQuickstart(): React.JSX.Element {
  return (
    <>
      <DocH title="Tu primera misión" level={2} />
      <Lead>
        En unos minutos vas a llevar <B weight={600}>una idea</B> de cero hasta ver a tu party de
        agentes construyéndola en vivo. Lo único que necesitas: Mission Control abierto y Claude
        Code al lado.{" "}
        <i>Recuerda : Mission Control solo muestra; los comandos los pegas en Claude Code.</i>
      </Lead>
      <EmpezarPrereqs />
      <QuickStep
        n={1}
        title="Personaliza tu fábrica (solo la 1ª vez)"
        body="Corre el onboarding para que la fábrica conozca tus intereses y objetivos. Si ya lo hiciste, salta al paso 2."
        cmd="/pandacorp:onboarding"
      />
      <QuickStep
        n={2}
        title="Captura una idea"
        body="Describe algo que quieras construir. Nace una ficha en la columna «Descubierta» del Tablero, con investigación ligera y un score."
        cmd="/pandacorp:new-idea"
      />
      <QuickStep
        n={3}
        title="Conviértela en proyecto (handoff)"
        body="Corre el handoff con el nombre de tu idea. Nace su carpeta/repo y se documenta el MVP (investigación + PRD + FRDs). La tarjeta avanza a «Documentada»."
        cmd="/pandacorp:spec <tu-idea>"
      />
      <QuickStep
        n={4}
        title="Diseña y arquitecta"
        body="Dos pasos cortos: mockups navegables y luego el blueprint + work orders. Apruebas cada uno con un gate ligero."
        cmd="/pandacorp:design"
      />
      <QuickStep
        n={5}
        title="¡Construye y MIRA!"
        body={
          <>
            Lanza la construcción y abre el proyecto desde <B weight={600}>Portafolio</B>. En{" "}
            <B weight={600}>Resumen</B>, mira <B weight={600}>La Fragua</B> en la parte superior:
            sus cuatro estaciones muestran el trabajo de los agentes. Esa es tu primera victoria.
          </>
        }
        cmd="/pandacorp:implement"
      />
      <NotePanel icon="bulb" iconColor="var(--amber)">
        <B weight={600}>Lo que acabas de ver:</B> Mission Control nunca llamó a Claude : solo leyó
        archivos y te dio el comando de cada paso; todo el trabajo salió de tu suscripción. ¿Quieres
        entender el porqué? Ve a <B weight={600}>Conceptos</B>. ¿Una tarea puntual? Mira las{" "}
        <B weight={600}>Guías</B>.
      </NotePanel>
      <EmpezarNext />
    </>
  );
}

// ---------------------------------------------------------------------------
// GUIDE pages (the prototype's 7 guides)
// ---------------------------------------------------------------------------

function GuideCapturar(): React.JSX.Element {
  return (
    <GuidePage
      title="Capturar una idea"
      intro="Cuatro formas de llenar la columna «Descubierta». Todas corren en la fábrica (panda-corp)."
      steps={[
        <>
          Tienes una idea propia → <Code>/pandacorp:new-idea</Code> y la describes. Nace su ficha
          con score.
        </>,
        <>
          ¿La idea es difusa? → <Code>/pandacorp:explore</Code> para desarrollarla en conversación
          antes de capturarla.
        </>,
        <>
          Quieres que la fábrica busque por ti → <Code>/pandacorp:discover</Code> rastrea
          oportunidades reales (Reddit, foros, reviews).
        </>,
        <>
          Para decidir cuál avanzar → <Code>/pandacorp:recommend</Code> te da un ranking
          justificado, sin mover nada.
        </>,
      ]}
      tip={
        <>
          Las fichas viven en <Code>factory/ideas/</Code>. El estado de cada idea vive SOLO en su
          frontmatter; el Tablero solo lo lee. El título siempre combina un nombre comercial
          creativo y una descripción breve: <Code>Nombre : qué hace</Code> (DR-127). Así puedes
          reconocer su propósito meses después. La descripción cubre el producto general, no solo su
          primer catálogo; al renombrar se conserva también la descripción.
        </>
      }
    />
  );
}

function GuideHandoff(): React.JSX.Element {
  return (
    <GuidePage
      title="Handoff: idea → proyecto"
      intro="El handoff es donde una idea deja de ser una ficha y nace como proyecto con su propio repo. Es el único comando que corres con el nombre de la idea."
      steps={[
        <>
          Desde la fábrica, corre <Code>/pandacorp:spec &lt;idea&gt;</Code> con el nombre de tu
          idea.
        </>,
        <>
          Se crea la carpeta/repo del proyecto y se copian las plantillas de la fábrica (overlay:
          AGENTS.md, CLAUDE.md como import de una línea, status.yaml…).
        </>,
        <>
          Un equipo de researchers investiga (competencia, fuentes, viabilidad) y el product-manager
          escribe el PRD + FRDs con criterios verificables por máquina.
        </>,
        <>
          La tarjeta avanza a «Documentada». Desde aquí, toda la documentación del producto vive en
          el proyecto.
        </>,
      ]}
      tip={
        <>
          Después del handoff, las demás fases (<Code>:design</Code>, <Code>:blueprint</Code>,{" "}
          <Code>:implement</Code>…) se corren DENTRO de la carpeta del proyecto, sin nombre.
        </>
      }
    />
  );
}

function GuideModo(): React.JSX.Element {
  return (
    <GuidePage
      title="Construir, reanudar y elegir objetivo"
      intro="En Comandos o Campaña eliges Construir, Reanudar u Objetivo: FRD o tarjeta. La concurrencia se adapta a los recursos medidos."
      steps={[
        <>
          Construir el plan pendiente: <Code>/pandacorp:implement</Code>. Una petición conversada
          fija su alcance en una tarjeta citada antes de ejecutar.
        </>,
        <>
          Objetivo por FRD: <Code>/pandacorp:implement frd-05-settings</Code>. Objetivo por tarjeta:{" "}
          <Code>/pandacorp:implement change:mc-fix-pagination</Code>. Se comprueban las dependencias
          antes de construir.
        </>,
        <>
          Reanudar el mismo run: <Code>/pandacorp:implement --resume &lt;run-id&gt;</Code>. El CLI
          verifica la propiedad de la lease; nunca toma un run ajeno activo.
        </>,
        <>
          El motor no drena otras tarjetas. Para guardar una idea sin construir, pide un borrador
          draft y que la sesión ejecute <Code>card check</Code>.
        </>,
      ]}
      tip={
        <>
          La escalera 1/2/3/5/8 limita las unidades simultáneas según memoria, swap y disco. El paso
          es un techo, no el número de agentes activos. El detalle de objetivos está en{" "}
          <ManualLink group="guides" slug="g-implement-parcial">
            Build parcial: por FRD o tarjeta
          </ManualLink>
          .
        </>
      }
    />
  );
}

function GuideFeedback(): React.JSX.Element {
  return (
    <>
      <DocH title="Reportar un bug o responder una decisión" level={2} />
      <Lead>
        Una petición nueva se construye con <Code>/pandacorp:implement</Code> y alcance explícito.
        Las preguntas del run se responden con <Code>/pandacorp:decide</Code>; no amplían
        automáticamente el trabajo en marcha.
      </Lead>
      <ChannelsDiagram />
      <FeedbackDetail />
    </>
  );
}

function GuideProbar(): React.JSX.Element {
  return (
    <GuidePage
      title="Probar sin parar al agente"
      intro="El punto seguro es un commit de git, no un estado del agente. Puedes probar la última versión verificada mientras el agente sigue construyendo en su carpeta."
      steps={[
        "Mission Control te muestra la «última versión verificada · segura para probar» (el snapshot verificado y aterrizado en main) en Portafolio → Resumen.",
        <>
          Copia el comando del snapshot: crea un <Code>git worktree</Code> apuntando a ese commit en
          la carpeta de revisión dedicada (
          <Code>/Users/Shared/review-worktrees/&lt;proyecto&gt;</Code>, fuera de{" "}
          <Code>Proyectos/</Code> : DR-090).
        </>,
        "Pruebas ahí, en paz, mientras el agente sigue en la suya. Da igual si está a medias: no tocas su carpeta.",
      ]}
      tip={
        <>
          El motor <B weight={600}>repara antes de bloquear</B>: si un WO o el gate de revisión
          falla, intenta repararlo. Si no puede, lo marca BLOCKED con motivo y sigue con las
          unidades independientes. El snapshot seguro conserva su identidad; HEAD en una rama en
          construcción puede contener trabajo pendiente de verificar.
        </>
      }
    />
  );
}

function GuideTraspaso(): React.JSX.Element {
  return (
    <GuidePage
      title="Pasar el proyecto a otra persona"
      intro="Toda la info para retomar un proyecto vive en archivos, no en el chat. Por eso se puede pasar a otra persona (u otra sesión, otra compu, o el celular)."
      steps={[
        <>
          El estado vive en <Code>.pandacorp/status.yaml</Code>; la bitácora de iteración en{" "}
          <Code>.pandacorp/comms/iteration.md</Code>; el avance en{" "}
          <Code>.pandacorp/comms/progress.md</Code>.
        </>,
        <>
          El know-how (estándares, agentes, comandos) llega por el <B weight={600}>plugin</B> : no
          hay que copiar nada de la fábrica al proyecto.
        </>,
        "La otra persona instala el plugin, abre el proyecto y Mission Control le da el contexto completo: el flujo, los comandos y el estado.",
      ]}
      tip="Regla de oro: cada dato vive en UN solo lugar; el otro lado guarda un puntero. Por eso el avance sobrevive a perder la conversación."
    />
  );
}

function GuidePlugin(): React.JSX.Element {
  return (
    <GuidePage
      title="Actualizar el plugin"
      intro="El know-how se empaqueta como un plugin de Claude Code. Tras editar algo del plugin, hay que actualizarlo o los cambios nuevos no toman efecto."
      steps={[
        "Commitea los cambios del plugin.",
        "Corre el comando de actualización (instala la versión = SHA del commit).",
        "Reinicia la sesión de Claude Code : los cambios aplican al reiniciar.",
      ]}
      tip="Mission Control te AVISA con un banner cuando editaste el plugin pero no lo actualizaste (compara el SHA instalado con el último commit del plugin)."
      extraCmd="claude plugin update pandacorp@panda-corp"
    />
  );
}

// ---------------------------------------------------------------------------
// CONCEPT pages (the prototype's docPage content)
// ---------------------------------------------------------------------------

function ConceptQueEs(): React.JSX.Element {
  return (
    <>
      <DocH title="Qué es Pandacorp" level={2} />
      <Card>
        <Body>
          Pandacorp es una <B weight={600}>fábrica de software hecha 100% con IA</B>. Tú aportas
          ideas o problemas; la fábrica los investiga, documenta, diseña, arquitecta y construye
          como aplicaciones reales : con intervención humana mínima.
        </Body>
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            margin: "14px 0",
          }}
        >
          <Chip tone="blue">tu idea</Chip>
          {RIGHT_ARROW}
          <Chip tone="violet">la fábrica (agentes de IA)</Chip>
          {RIGHT_ARROW}
          <Chip tone="green">app lanzada</Chip>
        </div>
        <Divider />
        <div
          style={{
            fontSize: "13px",
            fontWeight: 500,
            marginBottom: "6px",
            color: "var(--text)",
          }}
        >
          Dos objetivos
        </div>
        <Ul>
          <li>Apps que generen ingresos (muchas pequeñas suman).</li>
          <li>Apps que te faciliten la vida, monetizen o no.</li>
        </Ul>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)" }}>
          <B weight={500}>Esta app (Mission Control) es solo-lectura:</B> muestra el estado y te
          dice qué comando ejecutar. Nunca llama a Claude : el trabajo lo haces pegando los comandos
          en Claude Code, así sale de tu suscripción.
        </div>
      </Card>
      <QueEsDetail />
    </>
  );
}

function ConceptPipeline(): React.JSX.Element {
  return (
    <>
      <DocH title="El pipeline · de idea a producto" level={2} />
      <Lead>
        Cada idea recorre 6 etapas. La tarjeta avanza cuando apruebas el resultado de cada una; si
        no te gusta, re-corres el mismo comando y sigues puliendo (no avanza hasta tu ok). Copia el
        comando, pégalo en Claude Code en la carpeta que toca, y vuelve.
      </Lead>
      <Card>
        <PipelineDiagram />
      </Card>
      <NotePanel icon="flag">
        <B weight={500}>El handoff:</B> la idea vive en la fábrica hasta <Code>spec</Code>; ahí nace
        su propia carpeta/repo y desde entonces toda la documentación del producto vive en el
        proyecto.
      </NotePanel>
      <NotePanel icon="rotate" iconColor="var(--violet)">
        <B weight={500}>Iterar sin avanzar:</B> ¿no te gusta el output de una etapa? Vuelve a correr
        el mismo comando y sigues puliendo : la tarjeta no avanza hasta tu visto bueno. Tu feedback
        se guarda en <Code>.pandacorp/comms/iteration.md</Code>, así retomas aunque pierdas la
        conversación (otra sesión, otra compu, el celular).
      </NotePanel>
      <PipelineDetail />
    </>
  );
}

function ConceptEquipo(): React.JSX.Element {
  return (
    <>
      <DocH title="El equipo de agentes" level={2} />
      <Lead>
        La fábrica no es un solo agente: es un equipo de obreros especializados que los skills
        delegan según la fase. Cada uno usa el modelo adecuado (el tier de juicio para decisiones,
        el estándar para trabajo real y el mecánico para pasos sin juicio). Su ficha completa está
        en <B weight={600}>Referencia → Agentes</B>.
      </Lead>
      <Card>
        <TeamDiagram />
      </Card>

      <DocH title="Quién hace qué" />
      <Body>
        El propietario es el único humano del equipo: todos los demás son agentes, cada uno con un
        rol definido, un modelo asignado y responsabilidades concretas. Esta es la ficha de cada
        uno, con la misma lista que ves arriba.
      </Body>
      <TeamBios />

      <DocH title="Cómo se orquesta el equipo" />
      <Body>
        El CLI <Code>pandacorp-build.mjs</Code> asigna unidades listas a trabajadores del runtime
        local. La concurrencia sigue la escalera 1/2/3/5/8 y las dependencias. Cada unidad de
        revisión tiene un único revisor con contexto independiente, incluso si usa el mismo modelo.
        El CLI registra los resultados y cerca las escrituras mediante lease y epoch. El cupo se
        comparte por cuenta: si una herramienta no tiene margen, las unidades nuevas pasan a la
        otra. Solo si ninguna puede trabajar se aparca el run con <Code>resumeAt</Code>. El lead
        actualiza <Code>get_usage</Code> antes de cada ola; leer el cupo no lanza un modelo. El cupo
        se reparte por ritmo de gasto: gana la cuenta que va más atrás respecto a un gasto constante
        hasta su reinicio, y la preferencia por tarea solo decide cuando ambas van parejas (15
        puntos de margen). Una cuenta sin lectura nunca gana a una conocida con margen, y una que
        pasa del 85 % yendo adelantada queda al final; si ambas están así, gana la de menor uso
        máximo ajustado. Una lectura antigua con reinicio futuro conserva su porcentaje más 5 puntos
        de margen, o 10 si supera 24 horas. Ese margen se aplica también al comprobar las reservas;
        confirmar un reinicio exige una lectura fresca. En la cuenta Codex con solo ventana semanal,
        la ventana de 5 horas ausente es no aplicable, no desconocida.
      </Body>
      <NotePanel icon="grid" iconColor="var(--violet)">
        <B weight={500}>En Mission Control,</B> La Fragua muestra a los agentes activos con sus
        avatares animados. Los estados reflejan el trabajo en tiempo real: el agente se mueve cuando
        trabaja, se congela cuando espera y celebra cuando completa una work order.
      </NotePanel>
    </>
  );
}

function ConceptEstandares(): React.JSX.Element {
  return (
    <>
      <DocH title="Estándares y reglas" level={2} />
      <Lead>
        El know-how de cómo se construye se inyecta en cada proyecto. Son <B weight={600}>31</B>{" "}
        estándares en <B weight={600}>11 dominios</B> : desde convenciones y arquitectura hasta
        manejo de errores, resiliencia, auth, modelado de datos, disciplina de implementación con
        IA, la investigación de incidentes (<Code>debugging.md</Code>: reproducir primero,
        sospechosos con evidencia, guardas de atribución) y las convenciones de prompting de la
        propia fábrica (DR-114: la forma se recalibra para los modelos en uso, el contenido se
        verifica, la gobernanza es intocable). Cada uno sigue la{" "}
        <B weight={600}>plantilla ejecutable</B>: Regla + «cómo se verifica» con su check NOMBRADO +
        por qué. Y las <B weight={600}>reglas de decisión</B> son los defaults pre-aprobados para
        que la IA no te pregunte cada vez. Todo el detalle en{" "}
        <B weight={600}>Referencia → Estándares</B> y <B weight={600}>Reglas de decisión</B>.
      </Lead>
      <Card>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--text-2)",
            marginBottom: "8px",
          }}
        >
          Los 11 dominios de estándares
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {[
            "Programación",
            "Arquitectura",
            "Diseño",
            "Accesibilidad",
            "Tecnología",
            "Calidad",
            "Seguridad",
            "Operación",
            "Datos/Privacidad",
            "Producto/Docs",
            "Fábrica/Portabilidad",
          ].map((d) => (
            <Chip key={d} tone="slate">
              {d}
            </Chip>
          ))}
        </div>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          <B weight={500}>Severidad:</B> <Chip tone="coral">MUST</Chip> obligatorio ·{" "}
          <Chip tone="amber">SHOULD</Chip> recomendado · <Chip tone="slate">MAY</Chip> opcional. La
          IA solo te escala si va a romper un MUST.
        </div>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          <B weight={500}>El registro de reglas</B> (<Code>rule-registry.md</Code>) indexa las ~157
          reglas con su estado real de enforcement: <Chip tone="green">wired</Chip> un script/gate
          la verifica solo · <Chip tone="amber">manual</Chip> un paso humano NOMBRADO ·{" "}
          <Chip tone="coral">aspirational</Chip> nada la verifica (un MUST aspiracional es un
          defecto : hoy hay <B weight={600}>cero</B>). <Code>check-standards.sh</Code> valida la
          plantilla, deriva los conteos en vivo y avisa si reaparece uno.{" "}
          <B weight={500}>Sesión de promoción de memoria (2026-09-03):</B> 7 reglas nuevas nacidas
          de lecciones corroboradas del store, todas <Chip tone="amber">manual</Chip>: CONV-14
          (trampas verificadas: comparación léxica de ISO-8601, caché de gray-matter,{" "}
          <Code>git add -f</Code> bajo un directorio ignorado después), CONV-15 (voz del copy de
          producto: la raya larga está prohibida por ser el tell más fiable de prosa generada por
          IA), DOCC-5 (promesa sin mecanismo: toda afirmación de que algo se dispara nombra su call
          site instalado, envía el cableado, o cita un <Code>BL-*</Code>), INFRA-5 (estado nuevo
          gitignoreado necesita backstop externo y un trigger de escritura que dispare de verdad),
          INFRA-6 (los gates de seguridad matchean TEXTO: cambia cómo lo expresas, nunca el gate),
          BUILD-2 (el veredicto de un gate es su propio exit code, nunca el de un pipe) y BUILD-3
          (triaje de colisión de puerto y lock huérfano antes de llamar regresión a un e2e rojo).
          CONV-13 se amplió en la misma sesión: la regla ya no cubre solo lo que le dices al owner,
          sino también cualquier diagnóstico o plan de fix que construyas sobre un sustituto del
          artefacto vivo.
        </div>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          <B weight={500}>Fuente única de verdad (DR-115, 2026-07-05):</B> cada hecho (un conteo, un
          estado, un nivel) tiene <B weight={600}>un solo escritor</B>; todo lo demás{" "}
          <B weight={600}>deriva</B> a través de un único resolver : nunca duplica. Un valor
          derivado solo puede almacenarse como <B weight={600}>cache honesto</B> (escritor único
          nombrado + re-derivación en puntos seguros + documentado como réplica), y ninguna
          superficie de display lo lee si existe un resolver vivo. Una segunda derivación
          independiente del mismo hecho es un defecto que el reviewer rechaza. Canónico:{" "}
          <Code>single-source-of-truth.md</Code>.
        </div>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          <B weight={500}>
            Consistencia documental : el gate de supersesión completa (DR-116, 2026-07-05):
          </B>{" "}
          ninguna regla puede sobrevivir en las sombras. Si cambias una regla en un doc pero su
          enunciado viejo sigue vivo en otro, dos agentes leen dos verdades y se desvían : el patrón
          raíz de las ~21 contradicciones que encontró la auditoría (el motor construyó DOS cambios
          cuando pediste UNO). El gate <B weight={600}>nunca bloquea el cambio</B>, solo su
          propagación INCOMPLETA. Dos casos: un <B weight={600}>set recién generado</B> (PRD+FRDs de{" "}
          <Code>spec</Code>, blueprint+WOs de <Code>architecture</Code>) lo revisa un verificador
          FRESCO : una contradicción interna dura <B weight={600}>bloquea el cierre de la fase</B>{" "}
          (como un <Code>[NEEDS CLARIFICATION]</Code> pendiente); una{" "}
          <B weight={600}>edición al corpus existente</B> (<Code>implement</Code>/<Code>learn</Code>
          ) exige que la supersesión sea COMPLETA : declaras qué regla vieja reemplazas y el
          verificador confirma que ningún doc la sigue afirmando y que el porqué quedó registrado
          (las dos escrituras). Un <B weight={500}>barrido advisory semanal</B> caza la deriva que
          se cuele : reporta y ficha como <Code>BL-*</Code>, nunca edita ni bloquea. Canónico:{" "}
          <Code>document-consistency.md</Code>.
        </div>
      </Card>
      <EstandaresDetail />
    </>
  );
}

function ConceptArquitectura(): React.JSX.Element {
  return (
    <>
      <DocH title="Arquitectura del sistema" level={2} />
      <Lead>
        La fábrica (este repo) guarda el CÓMO: el know-how, la base de ideas y el portfolio. Los
        productos viven en repos separados, cada uno con su propia documentación. Mission Control
        solo refleja el estado.
      </Lead>
      <Card>
        <ArchDiagram />
      </Card>
      <NotePanel>
        <B weight={500}>Regla de oro:</B> cada dato vive en UN solo lugar; el otro lado guarda un
        puntero. El proyecto nunca necesita leer la fábrica para trabajar : los estándares llegan
        por el plugin.
      </NotePanel>
      <ArquitecturaDetail />
    </>
  );
}

function ConceptCockpit(): React.JSX.Element {
  return (
    <>
      <DocH title="Mission Control por dentro" level={2} />
      <Lead>
        Mission Control es la interfaz de control de la fábrica: una aplicación Next.js con App
        Router que vive dentro de <Code>panda-corp/mission-control/</Code>. Fue el primer proyecto
        que la fábrica construyó para sí misma (dogfooding). Esta página explica su estructura
        interna.
      </Lead>
      <div style={{ marginBottom: "10px" }}>
        <Card>
          <CockpitDataDiagram />
        </Card>
      </div>
      <Card>
        <Ul>
          <li>
            <B weight={500}>Stack:</B> Next.js (App Router; los Server Components leen el
            filesystem) + TypeScript strict + Tailwind + Biome + Vitest.
          </li>
          <li>
            <B weight={500}>Sin base de datos:</B> el repo de la fábrica ES la base de datos. Sin
            auth. Escucha solo en 127.0.0.1.
          </li>
          <li>
            <B weight={500}>Nunca llama a Claude:</B> solo lee archivos. Toda ejecución la haces
            pegando comandos en Claude Code (tu suscripción Max).
          </li>
          <li>
            <B weight={500}>Únicas escrituras:</B> descartar o restaurar una tarjeta de idea y
            marcarla como favorita.
          </li>
          <li>
            <B weight={500}>Se refresca solo:</B> re-lee los archivos cada pocos segundos tras
            ejecutar un comando.
          </li>
        </Ul>
      </Card>
      <CockpitDetail />
    </>
  );
}

function ConceptEstado(): React.JSX.Element {
  return (
    <>
      <DocH title="Estado y archivos · el modelo de datos" level={2} />
      <Lead>
        Todo el estado vive en archivos (no en una BD ni en el chat). Así el avance sobrevive a
        cortes, y la fábrica y Mission Control leen exactamente lo mismo.
      </Lead>
      <Card>
        <div style={{ overflowX: "auto" }}>
          <StateTable />
        </div>
      </Card>
      <NotePanel icon="lock" iconColor="var(--violet)">
        La señal de vida viene de la lease de <Code>.pandacorp/run/build/</Code>, renovada por
        comandos durante 30 minutos. <Code>state.json</Code> es un caché del trabajo en vuelo y{" "}
        <Code>admission.json</Code> explica el paso y motivo actuales. Una lease caducada muestra
        Sin señal. El estado durable de main avanza al aterrizar; verificado en una rama no
        significa entregado ni seguro para probar.
      </NotePanel>
      <Body>
        Mission Control comparte Git con la fábrica. Su overlay conserva en Git los archivos
        gestionados (guía, estado y scripts); run, comms, inbox, cuentas y cachés se excluyen de las
        nuevas incorporaciones. Los dos archivos antiguos de inbox ya versionados conservan su
        seguimiento hasta una limpieza explícita del índice. El hook pre-push compartido consulta su
        estado solo cuando los commits enviados a la rama principal afectan a mission-control. Los
        cambios que solo tocan la fábrica siguen su curso.
      </Body>
      <EstadoDetail />
    </>
  );
}

function ConceptHooks(): React.JSX.Element {
  return (
    <>
      <DocH title="Hooks, gates y seguridad" level={2} />
      <Lead>
        El principio: el modelo propone; <B weight={600}>scripts/CI/hooks verifican</B>. Un agente
        nunca marca sus propios checks.
      </Lead>
      <Lead>
        El Stop usa un pase ligero. Antes de entrar en main hay un pase completo, con un único dueño
        por carpeta: si otro está verificando, espera a que termine. Un sello solo evita repetirlo
        cuando el árbol, las dependencias, el entorno y los fixtures siguen idénticos. El navegador
        comparte un build de producción; sin inventario móvil conserva la cobertura anterior, y solo
        una revisión permite excluir duplicados. Los tests con escrituras pueden usar copias
        privadas por worker y servidores del mismo build si su inventario está revisado; los que
        comparten datos y las capturas visuales siguen en serie. <Code>--affected</Code> sirve para
        iterar y siempre es parcial. <Code>--no-bail</Code> recoge los fallos de todas las fases del
        navegador con un único worker, aunque falle una fase anterior. La certificación mantiene
        tres workers para los tests seguros y se detiene pronto (DR-158). El puerto privado del
        worktree vive en un archivo ignorado; la cola usa el puerto comprometido para conservar el
        origen de los datos.
      </Lead>
      <Lead>
        Para conservar esa velocidad al crecer la suite, cada spec nueva o modificada lleva una
        clasificación revisada: paralela de lectura, aislada por worker o serial, y cobertura móvil.
        Si falta, el gate avisa y conserva la ejecución serial en ambas plataformas. Vitest usa Node
        por defecto y carga DOM y jest-dom solo donde se declaran. El presupuesto bloquea cuando el
        tiempo sumado de tests nuevos supera su límite revisado; las demoras de tests existentes
        solo avisan (DR-159). Solo Mission Control interno admite exclusiones por ID exacto con
        firma del owner y vencimiento de hasta 14 días. La clave se fija en main de la fábrica; cada
        firma requiere su aprobación en el diálogo de Keychain de macOS. Los agentes nunca las
        autorizan. Las pruebas siguen ejecutándose; el sello vence con la primera exclusión. El pase
        nocturno desde main ignora las exclusiones, registra resultados y nunca certifica (DR-165).
      </Lead>
      <HooksDiagram />
      <NotePanel icon="lock">
        Los gates humanos (producción, gastar dinero, borrar datos, comunicaciones externas) se
        aplican como <B weight={500}>reglas deny duras</B> en settings.json, no como límites dichos
        en la conversación.
      </NotePanel>
      <DocH title="Blindaje del estado sin historia git (BL-0035)" />
      <Lead>
        La capa gitignored (<Code>.pandacorp/inbox</Code>, <Code>comms</Code>, ideas, perfil,
        portfolio, ledgers) no tiene historia git por diseño: un borrado ahí es pérdida permanente.
        Tras el incidente de 2026-07-04 tiene doble blindaje:
      </Lead>
      <NotePanel icon="database" iconColor="var(--violet)">
        <B weight={600}>Backup automático en cada SessionStart</B> a{" "}
        <Code>pandacorp-vault/backups/</Code> (una carpeta por día, 30 días de retención). Es{" "}
        <B weight={500}>aditivo dentro del día</B> : un borrado parcial en el origen nunca encoge el
        snapshot : y emite una línea-resumen visible (nº de ficheros + fallos), para que un backup
        roto no se disfrace de backup sano. Dónde vive todo este estado personal y cómo restaurarlo
        en una máquina nueva: ver <B weight={500}>«El vault · tu estado personal»</B>.
      </NotePanel>
      <NotePanel icon="shield" iconColor="var(--amber)">
        <B weight={600}>Rutas protegidas en el gate de comandos.</B> <Code>block-dangerous.sh</Code>{" "}
        bloquea el borrado recursivo que ALCANCE una ruta protegida : también el borrado del{" "}
        <B weight={500}>directorio padre</B> (<Code>rm -rf mi-app</Code> contiene su{" "}
        <Code>.pandacorp</Code> sin nombrarlo), el flag al final (<Code>rm ruta -r</Code>) y{" "}
        <Code>find … -delete</Code> : y es fail-closed si su propio parser (jq) falta. Probado por
        una matriz canary de 36 casos (<Code>test-block-dangerous.sh</Code>).
      </NotePanel>
      <HooksDetail />
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: El vault · tu estado personal
// ---------------------------------------------------------------------------

/** What lives inside the pandacorp-vault sibling folder. */
const VAULT_CONTENTS: readonly {
  readonly name: string;
  readonly what: React.ReactNode;
}[] = [
  {
    name: "personal.git/",
    what: (
      <>
        el <B weight={600}>overlay</B>: un repo git <i>bare</i> que versiona SOLO tus archivos
        personales (ideas, perfil, portfolio, ports, ledger, memoria). Tiene remoto privado en
        GitHub y se auto-commitea y sube en cada arranque de sesión.
      </>
    ),
  },
  {
    name: "backups/",
    what: (
      <>
        los <B weight={600}>respaldos diarios</B> de toda la capa gitignoreada (una carpeta por día,
        30 días de retención). Escritos automáticamente en cada arranque de sesión.
      </>
    ),
  },
  {
    name: "README.md",
    what: "una nota que describe qué es la carpeta, por si la encuentras suelta un día.",
  },
] as const;

/** The 5-step new-machine restore drill (mirrors infra.md). */
const RESTORE_STEPS: readonly {
  readonly key: string;
  readonly title: React.ReactNode;
  readonly body: React.ReactNode;
  readonly cmd?: string;
}[] = [
  {
    key: "toolchain",
    title: "El toolchain",
    body: (
      <>
        Instala el runtime (fnm + node, pnpm), Claude Code y el plugin <Code>pandacorp</Code>. Sin
        esto no arranca nada.
      </>
    ),
  },
  {
    key: "factory-repo",
    title: "El repo de la fábrica",
    body: (
      <>
        Clona <Code>panda-corp</Code> (código y framework). Ojo: los archivos personales están
        gitignoreados, así que <B weight={600}>vuelven vacíos</B> aquí : los rellena el paso 3.
      </>
    ),
    cmd: "git clone <panda-corp> ~/Proyectos/panda-corp",
  },
  {
    key: "vault-overlay",
    title: "El overlay del vault",
    body: (
      <>
        Clona el repo privado como repo <i>bare</i> y hazle <Code>checkout</Code> sobre el árbol de
        la fábrica: tus archivos personales <B weight={600}>reaparecen en su sitio</B>.
      </>
    ),
    cmd: "git clone --bare <vault> pandacorp-vault/personal.git && git --git-dir=…/personal.git --work-tree=…/panda-corp checkout",
  },
  {
    key: "sibling-projects",
    title: "Cada proyecto hermano",
    body: (
      <>
        Clona el repo propio de cada producto. Su estado de propietario en <Code>.pandacorp/</Code>{" "}
        (inbox, comms) se recupera restaurando <Code>backups/</Code> desde la nube y copiándolo de
        vuelta a cada proyecto.
      </>
    ),
  },
  {
    key: "deps-deploy-key",
    title: "Deps, deploy y la llave",
    body: (
      <>
        <Code>pnpm install</Code>; re-lanza el deploy local (<Code>deploy-local.sh</Code> /
        launchd); y restaura la llave <Code>age</Code> en <Code>~/.config/pandacorp/</Code> desde tu
        gestor de contraseñas (no está en ningún repo ni en el vault, a propósito).
      </>
    ),
  },
] as const;

function ConceptVault(): React.JSX.Element {
  return (
    <>
      <DocH title="El vault · tu estado personal" level={2} />
      <Lead>
        Tus ideas, tu perfil, tu portfolio no viven en el repo : son personales y están{" "}
        <B weight={600}>gitignoreados</B>. ¿Dónde viven entonces, y cómo no perderlos? En una
        carpeta hermana: el <B weight={600}>vault</B>.
      </Lead>

      <DocH title="El vault: una carpeta hermana" />
      <Body>
        <Code>pandacorp-vault/</Code> es una carpeta que vive <B weight={600}>al lado</B> de{" "}
        <Code>panda-corp/</Code>, dentro de <Code>Proyectos/</Code>. Guarda todo el estado personal
        y local de la máquina que no puede vivir dentro del repo. Dentro hay tres cosas:
      </Body>
      <Card>
        {VAULT_CONTENTS.map((row, i) => (
          <KvRow key={row.name} label={<Code>{row.name}</Code>} isFirst={i === 0}>
            {row.what}
          </KvRow>
        ))}
      </Card>
      <NotePanel icon="circle" iconColor="var(--blue)">
        <B weight={600}>¿Por qué al lado y no fuera, como los deployments?</B> La regla de «mantener
        cosas fuera de <Code>Proyectos/</Code>» existe para que una herramienta no confunda un{" "}
        <B weight={500}>servidor que corre</B> (un deployment) con código fuente : es sobre cosas
        que <i>se ejecutan</i>. El vault no ejecuta nada (git estático + respaldos), así que se
        queda junto al código para que lo encuentres fácil. Lo que sí corre :{" "}
        <Code>local-deployments/</Code> : se queda fuera.
      </NotePanel>

      <DocH title="Una carpeta, dos repos" />
      <Lead>
        El modelo mental clave: es <B weight={600}>una sola carpeta en disco</B>, con{" "}
        <B weight={600}>dos repos git</B> que trackean conjuntos de archivos{" "}
        <B weight={600}>distintos</B>. Ningún archivo está en los dos.
      </Lead>
      <Card>
        <div style={{ overflowX: "auto" }}>
          <VaultDiagram />
        </div>
      </Card>
      <Body margin="12px 0 12px">
        La analogía que funciona:{" "}
        <B weight={600}>
          dos bibliotecarios catalogando estanterías distintas de la MISMA biblioteca
        </B>
        . Los libros nunca se mueven, y no hay una segunda biblioteca. El <i>work-tree</i> del
        overlay <B weight={600}>no es una copia</B> de <Code>panda-corp/</Code>: ambos repos «miran»
        la misma carpeta. Por eso el <Code>.git</Code> del overlay es diminuto (~232 KB, solo la
        historia de unos archivos de texto), no un duplicado del proyecto.
      </Body>
      <NotePanel icon="check" iconColor="var(--green)">
        <B weight={600}>No es una segunda fuente de verdad.</B> Cada archivo tiene exactamente una
        copia física y un repo que lo trackea (conjuntos disjuntos) → cero duplicación, cero deriva.
        Es la misma ley de fuente única de verdad (DR-115) que rige el resto de la fábrica, aplicada
        al almacenamiento.
      </NotePanel>

      <DocH title="Dos tipos de pérdida, dos protecciones" />
      <Body>
        Hay dos formas de perder tu trabajo, y cada una tiene su red de seguridad. No son
        intercambiables:
      </Body>
      <NotePanel icon="clock" iconColor="var(--violet)">
        <B weight={600}>Los backups → contra un borrado accidental.</B> Si alguien barre o borra una
        carpeta <Code>.pandacorp/</Code> del estado gitignoreado, el snapshot del día lo deshace.
        Cubren <B weight={500}>TODO</B>: el estado de propietario de cada proyecto (inbox/comms){" "}
        <B weight={500}>y</B> los archivos personales de la fábrica. Pero son{" "}
        <B weight={600}>locales</B> (viven en el vault) → no te salvan si pierdes el portátil.
      </NotePanel>
      <NotePanel icon="lock" iconColor="var(--amber)">
        <B weight={600}>El remoto privado del overlay → contra la pérdida del portátil.</B> Los
        datos personales de la fábrica (ideas, perfil) están <B weight={500}>offsite</B> en un
        GitHub privado. Si el disco muere, tus ideas siguen ahí.
      </NotePanel>
      <NotePanel icon="alert" iconColor="var(--amber)">
        <B weight={600}>Pendiente (recuperación ante desastre real):</B> hoy los backups son SOLO
        locales. Para sobrevivir a la pérdida del equipo necesitan una{" "}
        <B weight={600}>copia en la nube</B> : mientras no la haya, solo el overlay está a salvo
        offsite, no el estado de los proyectos hermanos.
      </NotePanel>

      <DocH title="Traer todo a una máquina nueva" />
      <Lead>
        El estado completo vive en unas pocas fuentes disjuntas. Para reconstruir la fábrica desde
        cero, en orden:
      </Lead>
      {RESTORE_STEPS.map((step, i) => (
        <QuickStep key={step.key} n={i + 1} title={step.title} body={step.body} cmd={step.cmd} />
      ))}
      <NotePanel icon="external" iconColor="var(--violet)">
        Las <B weight={600}>dos fuentes que deben estar vivas FUERA del equipo</B> para que esto
        funcione: el <B weight={500}>remoto privado del overlay</B> (paso 3) y una{" "}
        <B weight={500}>copia offsite de los backups</B> (paso 4). El vault en disco es local : y
        muere con el disco.
      </NotePanel>

      <DocH title="Y las llaves, ¿dónde?" />
      <NotePanel icon="lock" iconColor="var(--amber)">
        <B weight={600}>Los secretos NO van en el vault.</B> La llave <Code>age</Code> de SOPS vive
        en <Code>~/.config/pandacorp/</Code> : tu carpeta de usuario, privada : por dos razones:{" "}
        <Code>/Users/Shared/</Code> es multi-usuario en macOS (lugar equivocado para una llave
        privada), y <Code>~/.config/</Code> es donde las herramientas la buscan por defecto (XDG).
        Se restaura desde tu gestor de contraseñas, nunca desde un repo.
      </NotePanel>
    </>
  );
}

function ConceptStacks(): React.JSX.Element {
  return (
    <>
      <DocH title="Stacks · golden paths" level={2} />
      <Lead>
        3 golden paths documentados (el viejo D :scraping: se plegó en C: era el mismo stack) más
        una lista de <B weight={600}>puntos de partida</B> para casos nuevos. El{" "}
        <B weight={600}>architect</B> elige el que encaja (lo apruebas en el blueprint) y puede
        proponer algo mejor con trade-offs. Son combinables : el caso Funkos = C para recolectar + A
        para mostrar.
      </Lead>
      <StacksTable />
      <StacksDetail />
    </>
  );
}

function ConceptDesatendida(): React.JSX.Element {
  return (
    <>
      <DocH title="Construcción desatendida · técnico" level={2} />
      <Lead>
        El mismo CLI determinista coordina a Claude Code y Codex. La sesión usa sus propias
        herramientas y solo promete continuidad cuando existe un mecanismo observado.
      </Lead>
      <WorkflowShapeDiagram />
      <DesatendidaDetail />
      <Card>
        <SnapshotMini />
      </Card>
      <NotePanel>
        <ManualLink group="guides" slug="g-implement-parcial">
          Motor de construcción v2
        </ManualLink>
        : alcance, revisión y aterrizaje por el mismo camino.
      </NotePanel>
    </>
  );
}

function ConceptPlugin(): React.JSX.Element {
  return (
    <>
      <DocH title="El plugin" level={2} />
      <Lead>
        El know-how se empaqueta como un plugin de Claude Code, disponible en cualquier carpeta.
      </Lead>
      <div style={{ marginBottom: "10px" }}>
        <Card>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--text-2)",
              marginBottom: "6px",
            }}
          >
            Estructura
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "12px",
              color: "var(--text-2)",
              lineHeight: 1.8,
            }}
          >
            plugin/
            <br />
            ├── skills/ · los comandos /pandacorp:*
            <br />
            ├── agents/ · los obreros especializados
            <br />
            ├── hooks/ · block-dangerous, verify-before-stop, eventos
            <br />
            └── templates/ · scaffolds por golden path
          </div>
        </Card>
      </div>
      <Card>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--text-2)",
            marginBottom: "6px",
          }}
        >
          Instalación y mantenimiento
        </div>
        <Body size="13px" margin="0 0 8px">
          Instalado desde un marketplace local, con scope de usuario. Tras editar algo en plugin/:{" "}
          <Code>bumpear la versión</Code> → <Code>commit</Code> → <Code>claude plugin update</Code>{" "}
          → reiniciar sesión.
        </Body>
        <div style={{ fontSize: "12px", color: "var(--text-2)" }}>
          <span
            aria-hidden="true"
            style={{ fontSize: "13px", verticalAlign: "-2px", color: "var(--amber)" }}
          >
            <Icon name="alert" size="sm" />
          </span>{" "}
          Mission Control detecta cuando editaste el plugin pero no lo actualizaste (compara el SHA
          instalado con el repo) y muestra un aviso.
        </div>
      </Card>
      <PluginDetail />
    </>
  );
}

function ConceptAutoaprendizaje(): React.JSX.Element {
  return (
    <>
      <DocH title="Autoaprendizaje · cómo la fábrica se vuelve más lista" level={2} />
      <Lead>
        La fábrica aprende de cada proyecto: cada problema resuelto, veredicto de librería, truco o
        patrón se guarda como una <B weight={600}>lección reutilizable</B> en{" "}
        <Code>factory/memory/</Code>. Los agentes la consultan en el siguiente proyecto : así la
        fábrica se vuelve más lista y construye más rápido con el uso, sin reentrenar ningún modelo.
      </Lead>
      <Card>
        <SelfLearningLoop />
      </Card>

      <DocH title="Los 3 actores · quién hace qué" />
      <div style={{ marginBottom: "8px" }}>
        <Card>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <span
              aria-hidden="true"
              style={{ fontSize: "18px", color: "var(--teal)", marginTop: "1px" }}
            >
              <Icon name="file" size="sm" />
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text)" }}>
                El cronista (
                <span style={{ fontFamily: "var(--font-mono, monospace)" }}>librarian</span>) · el
                obrero
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--text-2)",
                  marginTop: "3px",
                  lineHeight: 1.5,
                }}
              >
                Lee la bandeja y los rastros del proyecto y escribe las lecciones limpias. No lo
                llamas tú : trabaja por dentro cuando el comando se lo pide.
              </div>
            </div>
          </div>
        </Card>
      </div>
      <div style={{ marginBottom: "8px" }}>
        <Card>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <span
              aria-hidden="true"
              style={{ fontSize: "18px", color: "var(--violet)", marginTop: "1px" }}
            >
              <Icon name="book" size="sm" />
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text)" }}>
                <span style={{ fontFamily: "var(--font-mono, monospace)" }}>/pandacorp:memory</span>{" "}
                · el mando
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--text-2)",
                  marginTop: "3px",
                  lineHeight: 1.5,
                }}
              >
                <B weight={500}>harvest</B> llena el cuaderno · <B weight={500}>review</B> lo limpia
                y propone ascensos · <B weight={500}>status</B> te muestra la cola. Desde el loop v2
                ya no lo corres tú: el cierre de cada build y la rutina diaria lo invocan solos.
                Nunca asciende nada por sí solo.
              </div>
            </div>
          </div>
        </Card>
      </div>
      <Card>
        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
          <span
            aria-hidden="true"
            style={{ fontSize: "18px", color: "var(--green)", marginTop: "1px" }}
          >
            <Icon name="book" size="sm" />
          </span>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text)" }}>
              <span style={{ fontFamily: "var(--font-mono, monospace)" }}>/pandacorp:learn</span> ·
              el ascenso
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "var(--text-2)",
                marginTop: "3px",
                lineHeight: 1.5,
              }}
            >
              Convierte una lección en standard / regla / skill : eso cambia cómo se construye TODO,
              así que siempre pasa por tu visto bueno.
            </div>
          </div>
        </div>
      </Card>

      <DocH title="La captura es general y automática" />
      <p
        style={{
          fontSize: "13px",
          color: "var(--text-2)",
          margin: "0 0 10px",
          lineHeight: 1.6,
        }}
      >
        No depende de construir software: en{" "}
        <B weight={600}>cualquier skill o incluso conversando</B>, si aparece algo durable (un
        arreglo, un veredicto, un truco) se apunta solo a una bandeja :{" "}
        <B weight={600}>en el mismo turno en que ocurre</B>, nunca "al final de la sesión" (loop v2:
        diferir la captura es perderla). Una regla en <Code>.pandacorp/guide.md</Code> y en el{" "}
        <Code>CLAUDE.md</Code> de la fábrica lo dispara; un hook de cierre re-escanea la
        conversación como red de seguridad por si algo se escapó; luego el cronista lo pule. Tres
        niveles:
      </p>
      <Card>
        <ChipFlow>
          <Chip tone="violet">1 · Capturar (siempre)</Chip>
          {RIGHT_ARROW}
          <Chip tone="violet">2 · Refinar (cronista)</Chip>
          {RIGHT_ARROW}
          <Chip tone="green">3 · Consolidar (a regla, con tu ok)</Chip>
        </ChipFlow>
      </Card>

      <DocH title="Las protecciones · por qué no se llena de basura ni se envenena" />
      <Card>
        <Ul>
          <li>
            <B weight={500}>Dedup A.U.D.N.:</B> cada nota se resuelve en AÑADIR / ACTUALIZAR /
            FUSIONAR / IGNORAR : capturar mucho no engorda el cuaderno.
          </li>
          <li>
            <B weight={500}>Procedencia:</B> cada lección marca quién la dijo (tú &gt; verificado
            por CI &gt; el agente). Lo que infirió el agente necesita corroborarse antes de valer.
          </li>
          <li>
            <B weight={500}>Candidata → activa:</B> nace como candidata y solo se da por buena con
            corroboración <B weight={500}>cruzada</B> (loop v2): la confirma un proyecto DISTINTO
            del que la produjo, o la dijiste tú / la verificó un script. Una lección auto-inferida
            de una sola experiencia jamás se auto-activa.
          </li>
          <li>
            <B weight={500}>Uso medido, no prometido:</B> los agentes citan la lección (LESSON-NNNN)
            en el documento que escriben y un script cuenta esas citas : los contadores nunca se
            editan a mano. La poda por "nunca usada" está congelada hasta que haya medición real de
            ≥3 proyectos.
          </li>
          <li>
            <B weight={500}>Gate humano:</B> convertir una lección en regla siempre es tu decisión
            (con una sola excepción acotada: un estándar suave que llega con su verificador
            automático puede aplicarse solo, avisándote).
          </li>
        </Ul>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)" }}>
          <span
            aria-hidden="true"
            style={{ fontSize: "13px", verticalAlign: "-2px", color: "var(--amber)" }}
          >
            <Icon name="alert" size="sm" />
          </span>{" "}
          Lección del research: <B weight={500}>capturar de más no es mejor</B> : un agente que se
          fía de sus propias reflexiones envenena la memoria. Por eso solo se capturan notas
          ancladas a evidencia, nunca opiniones. Desde 2026-07-09 esto es una regla dura con
          verificador: el <Code>source:</Code> de una lección debe citar un localizador comprobable
          (una fecha, un id, un fichero, un commit, una URL) o <Code>validate-memory.sh</Code> pone
          la memoria en rojo.
        </div>
      </Card>

      <DocH title="La cola de promociones · decides cuando quieras" />
      <p
        style={{
          fontSize: "13px",
          color: "var(--text-2)",
          margin: "0 0 10px",
          lineHeight: 1.6,
        }}
      >
        Cuando <Code>review</Code> cree que una lección merece ser regla : o cuando{" "}
        <B weight={600}>3 proyectos la citaron</B> (el escalador automático del loop v2) : se marca{" "}
        <Code>promotion: proposed</Code> y queda guardada en su propio archivo, no en la
        conversación. La ves en el <B weight={500}>buzón de Propuestas</B> de Mission Control o en
        el reporte de la rutina diaria, el día que quieras, sin presión. Apruebas →{" "}
        <Code>/learn</Code> la asciende; rechazas → sigue siendo lección útil, solo que no regla.
        Una tercera vía: <Code>/learn</Code> también puede promover una lección{" "}
        <B weight={500}>directo, en la misma conversación</B>, sin pasar antes por{" "}
        <Code>promotion: proposed</Code>, cuando el dueño la aprueba ahí mismo (así llegó
        LESSON-0147 a PROMPT-8, 2026-07-15).
      </p>
      <Card>
        <ChipFlow>
          <Chip tone="slate">proposed</Chip>
          {RIGHT_ARROW}
          <Chip tone="amber">tú revisas · status</Chip>
          {RIGHT_ARROW}
          <Chip tone="green">approved</Chip>
          <span style={{ color: "var(--text-3)" }}>o</span>
          <Chip tone="slate">rejected</Chip>
        </ChipFlow>
      </Card>
      <NotePanel icon="check" iconColor="var(--green)">
        Al aprobar, <Code>/learn</Code> hace back-link a la lección y marca{" "}
        <Code>promotion: approved</Code> <B weight={500}>y</B> <Code>status: active</Code>{" "}
        (BL-0088): tu aprobación ya es corroboración más fuerte que el umbral cruzado de proyectos,
        así que una lección aprobada nunca se queda invisible en <Code>status: candidate</Code>.
      </NotePanel>

      <DocH title="Qué NO es autoaprendizaje" />
      <Card>
        <Ul>
          <li>
            <B weight={500}>No es reflexión sobre reflexiones:</B> las lecciones se anclan en
            evidencia concreta (un bug real, un diff, un fallo de test), no en lo que el agente
            «cree que aprendió». El único paso sintético permitido, el pase de reflexión que agrupa
            3 o más lecciones de un dominio en un patrón, sintetiza desde lecciones ancladas y nunca
            desde otras reflexiones. Es una regla dura con verificador (MEM-1): el{" "}
            <Code>source:</Code> de una lección debe citar un localizador comprobable (una fecha, un
            id, un archivo, un commit o una URL) o <Code>validate-memory.sh</Code> pone la memoria
            en rojo.
          </li>
          <li>
            <B weight={500}>No es confianza en el agente:</B> el uso se mide con citas contadas por
            script (<Code>count-lesson-citations.sh</Code>), la validez exige corroboración cruzada
            y los verificadores son deterministas. Antes de trabajo no trivial, cada builder lee{" "}
            <Code>factory/memory/INDEX.md</Code> (una línea por lección activa con su trigger «úsala
            cuando…») y abre las que aplican.
          </li>
          <li>
            <B weight={500}>No es memoria de conversación:</B> no se guardan conversaciones
            completas, solo lecciones atómicas y falsificables.
          </li>
          <li>
            <B weight={500}>No es promoción sin gate:</B> solo el tier medio (un SHOULD con
            verificador) se aplica solo, y siempre notificando; todo lo demás espera al dueño.
          </li>
        </Ul>
      </Card>

      <DocH title="Tipos de lección" />
      <Card>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {[
            "problema → solución",
            "veredicto de librería",
            "patrón",
            "truco (gotcha)",
            "anti-patrón",
          ].map((t) => (
            <Chip key={t} tone="slate">
              {t}
            </Chip>
          ))}
        </div>
      </Card>
      <NotePanel icon="eye" iconColor="var(--violet)">
        <B weight={500}>Dónde lo ves:</B> en el <B weight={500}>buzón de Propuestas</B> de Mission
        Control (FRD-17): la cola de ascensos con su comando listo para copiar, las autosugerencias
        de la app y el panel de salud de la memoria (notas pendientes, último barrido diario y
        builds que cerraron sin cosechar). <Code>/pandacorp:memory status</Code> sigue disponible si
        prefieres la terminal.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// Shared helpers for the audit-gap concept pages
// ---------------------------------------------------------------------------

/** A two-column "key → value" row inside a Panel (label left, content right). */
function KvRow({
  label,
  isFirst,
  children,
}: {
  label: React.ReactNode;
  isFirst: boolean;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "baseline",
        padding: "7px 0",
        borderTop: isFirst ? undefined : "1px solid var(--line)",
      }}
    >
      <div
        style={{
          flex: "0 0 132px",
          fontSize: "12px",
          fontWeight: 600,
          color: "var(--text)",
        }}
      >
        {label}
      </div>
      <div
        style={{
          flex: 1,
          minWidth: 0,
          fontSize: "13px",
          color: "var(--text-2)",
          lineHeight: 1.55,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** A labelled chip + description row (e.g. a return_type or a verdict). */
function ChipDefRow({
  chip,
  tone,
  isFirst,
  children,
}: {
  chip: string;
  tone: Tone;
  isFirst: boolean;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        alignItems: "flex-start",
        padding: "8px 0",
        borderTop: isFirst ? undefined : "1px solid var(--line)",
      }}
    >
      <div style={{ flex: "0 0 116px" }}>
        <Chip tone={tone}>{chip}</Chip>
      </div>
      <div
        style={{
          flex: 1,
          minWidth: 0,
          fontSize: "13px",
          color: "var(--text-2)",
          lineHeight: 1.55,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** A small "step n + body" trail node with a down-arrow connector. */
function NumberedTrail({
  steps,
}: {
  steps: readonly { title: React.ReactNode; body: React.ReactNode }[];
}): React.JSX.Element {
  return (
    <div>
      {steps.map((s, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static authored ordered trail
        <div key={i}>
          <Card>
            <div style={{ display: "flex", gap: "11px", alignItems: "flex-start" }}>
              <CountPill count={i + 1} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: "13px", color: "var(--text)" }}>
                  {s.title}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "var(--text-2)",
                    lineHeight: 1.55,
                    marginTop: "3px",
                  }}
                >
                  {s.body}
                </div>
              </div>
            </div>
          </Card>
          {i < steps.length - 1 && <DownArrow marginLeft="14px" />}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: El arco económico
// ---------------------------------------------------------------------------

function ConceptArcoEconomico(): React.JSX.Element {
  return (
    <>
      <DocH title="El arco económico" level={2} />
      <Lead>
        No todas las ideas se construyen igual. El pipeline{" "}
        <B weight={600}>
          se bifurca según el <Code>return_type</Code>
        </B>{" "}
        de la idea y adapta lo que hace en cada fase: no es un pipeline único con forma de «app que
        cobra» : lee el tipo de retorno y se ajusta (DR-042).
      </Lead>

      <DocH title="Los cuatro tipos de retorno" />
      <Card>
        <ChipDefRow chip="personal" tone="blue" isFirst>
          El usuario eres tú. Se salta investigación de mercado/competencia, validación de demanda,
          precio y GTM; el foco es resolver bien tu necesidad.
        </ChipDefRow>
        <ChipDefRow chip="monetary" tone="green" isFirst={false}>
          App pensada para generar ingresos. Tratamiento completo: gate de demanda, unit-economics y
          plan de distribución.
        </ChipDefRow>
        <ChipDefRow chip="mixed" tone="violet" isFirst={false}>
          Útil para ti y monetizable a la vez. Mismo tratamiento que <Code>monetary</Code>.
        </ChipDefRow>
        <ChipDefRow chip="opportunity" tone="amber" isFirst={false}>
          Apalanca un activo tuyo (audiencia, comunidad, red, posicionamiento). Valida que el
          alcance es real y define una métrica de oportunidad; sin precio salvo que sea{" "}
          <Code>mixed</Code>.
        </ChipDefRow>
      </Card>

      <DocH title="El gate de demanda · puede matar una idea antes de construir" />
      <Body>
        <Code>/pandacorp:spec</Code> hace una pre-comprobación de demanda{" "}
        <B weight={600}>ANTES de crear la carpeta</B> del proyecto. Para <Code>monetary</Code>/
        <Code>mixed</Code> revisa si hay competidores <B weight={600}>que cobran de verdad</B> (el
        mercado existe y paga), si el dolor es frecuente y, en B2B, quién paga.
      </Body>
      <NotePanel icon="alert" iconColor="var(--coral)">
        Si la señal falta o contradice la idea,{" "}
        <B weight={600}>para y recomienda matar/pivotar : NO crea el proyecto</B> (matar aquí no
        deja un repo huérfano). Es la pieza que evita invertir diseño y construcción en una idea
        monetaria sin validar.
      </NotePanel>

      <DocH title="Unit-economics y kill-signals · viven en el PRD" />
      <Card>
        <Ul>
          <li>
            <B weight={500}>Unit-economics</B> : precio propuesto (anclado a los competidores que
            cobran) + coste variable por usuario activo (Polar ~4%+$0.40, Vercel Pro, tiers de
            Neon/R2/Resend/PostHog) + break-even de servilleta. El blueprint rellena el lado del
            coste.
          </li>
          <li>
            <B weight={500}>Kill-signals</B> : señales de muerte con umbrales numéricos (p. ej.{" "}
            <Code>&lt; N usuarios activos</Code> o <Code>$0 de ingresos a los 60 días</Code> →
            revisión formal). Para <Code>opportunity</Code>, la métrica de oportunidad.
          </li>
        </Ul>
      </Card>

      <DocH title="La distribución · en release" />
      <Body>
        <Code>/pandacorp:release</Code> es consciente del retorno: para <Code>monetary</Code>/
        <Code>mixed</Code>/<Code>opportunity</Code> produce además <Code>docs/launch-plan.md</Code>{" "}
        : el canal de adquisición principal + 3-5 borradores de posts para que tú publiques, bajo el
        gate de comunicaciones externas (DR-008). Para <Code>personal</Code>, se salta.
      </Body>
      <NotePanel icon="rocket" iconColor="var(--violet)">
        <B weight={600}>Desplegado ≠ lanzado:</B> una app sin usuarios no genera nada. El cierre del
        arco lo hace <Code>review-launch</Code> (kill / hold / double-down) : ver{" "}
        <B weight={600}>Después de lanzar</B>.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: Después de lanzar
// ---------------------------------------------------------------------------

function ConceptDespuesDeLanzar(): React.JSX.Element {
  return (
    <>
      <DocH title="Después de lanzar" level={2} />
      <Lead>
        <B weight={600}>Desplegado ≠ lanzado.</B> Que una versión esté desplegada no significa que
        tenga usuarios ni que funcione el negocio. El ciclo de vida no termina en el deploy:{" "}
        <Code>release</Code> es la fase en la que la idea <B weight={600}>YA está lanzada</B> : y
        desde ahí se itera. No hay una fase «operación» aparte: operar (leer métricas y decidir) es
        lo que haces estando ya en <Code>release</Code>.
      </Lead>

      <Card>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--text-2)",
            marginBottom: "8px",
          }}
        >
          Las 6 fases (termina en release)
        </div>
        <ChipFlow>
          <Chip tone="slate">investigación</Chip>
          {RIGHT_ARROW}
          <Chip tone="slate">product</Chip>
          {RIGHT_ARROW}
          <Chip tone="slate">design</Chip>
          {RIGHT_ARROW}
          <Chip tone="slate">architecture</Chip>
          {RIGHT_ARROW}
          <Chip tone="slate">implementation</Chip>
          {RIGHT_ARROW}
          <Chip tone="green">release</Chip>
        </ChipFlow>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          La <B weight={500}>auditoría :seguridad, calidad y métricas/telemetría:</B> es el{" "}
          <B weight={500}>último paso de la construcción</B> (<Code>implementation</Code>), no del
          release. Cuando una versión llega a <Code>release</Code> ya está endurecida y desplegada;{" "}
          <Code>release</Code> significa «ya está lanzado», y desde ahí iteras.
        </div>
      </Card>

      <DocH title="Interno vs externo · el mismo release" />
      <Lead>
        La distinción real no es lanzar-vs-operar, sino <B weight={600}>dónde se despliega</B> (el
        campo <Code>deploy_target</Code>). Es el mismo concepto :un release de un producto de
        software:; solo cambia el destino.
      </Lead>
      <Card>
        <ChipDefRow chip="internal" tone="blue" isFirst>
          Herramienta interna: vive sin servidor externo (como el propio Mission Control en{" "}
          <Code>127.0.0.1</Code>). <Code>/pandacorp:release</Code> aquí significa correrla en local
          : sin deploy a la nube ni gate de producción.
        </ChipDefRow>
        <ChipDefRow chip="external" tone="green" isFirst={false}>
          Producto desplegado fuera (Vercel, AWS, etc.), con su gate humano de producción. Hasta el
          release todo es local; ahí se conecta Vercel a GitHub con <Code>main</Code> como única
          rama de producción (nunca deploys manuales). Una vez lanzado, nada llega a{" "}
          <Code>main</Code> sin tu orden explícita (DR-138): estás en <Code>release</Code> e iteras.
        </ChipDefRow>
      </Card>

      <DocH title="review-launch · cierra el bucle (DR-043)" />
      <Lead>
        <Code>/pandacorp:review-launch</Code> es la <B weight={600}>iteración post-lanzamiento</B>:
        corre en un proyecto ya lanzado (precondición <Code>phase: release</Code>), no en una fase
        «operación» separada. Lee los objetivos del PRD, las métricas reales en PostHog (
        <Code>docs/analytics/events.md</Code>) según el <Code>return_type</Code>, compara, y
        actualiza las columnas de negocio del portfolio.
      </Lead>
      <NotePanel icon="shield" iconColor="var(--amber)">
        <B weight={600}>Antes de leer un solo número, dos asertos de procedencia</B> (los datos del
        proyecto equivocado son peores que ningún dato): que exista la telemetría de ESTE proyecto (
        <Code>docs/analytics/events.md</Code> : si falta, se detiene con «sin telemetría:
        instrumenta primero vía <Code>/pandacorp:implement</Code>» y NO emite veredicto), y que el
        proyecto de PostHog conectado sea el de esta app (si no coincide o no hay conexión, no lee
        de otra org: deja las consultas escritas para que las corras y reporta «sin datos para este
        proyecto»). Nunca inventa números.
      </NotePanel>
      <Card>
        <KvRow label="monetary / mixed" isFirst>
          usuarios activos, ingresos/MRR y el chequeo de unit-economics (¿los ingresos cubren el
          coste por usuario + el asiento de Vercel Pro?).
        </KvRow>
        <KvRow label="opportunity" isFirst={false}>
          la métrica de oportunidad (alcance/contactos/posicionamiento ganados).
        </KvRow>
        <KvRow label="personal" isFirst={false}>
          ¿el dueño realmente la usa (una señal mínima de uso)?
        </KvRow>
      </Card>

      <DocH title="Los tres veredictos" />
      <Card>
        <ChipDefRow chip="DOUBLE DOWN" tone="green" isFirst>
          La hipótesis se sostuvo (o va bien): recomienda el siguiente paso (encolar la próxima
          feature por la puerta única <Code>/pandacorp:implement</Code>, o empujar la distribución
          de <Code>docs/launch-plan.md</Code>).
        </ChipDefRow>
        <ChipDefRow chip="HOLD" tone="amber" isFirst={false}>
          No concluyente / demasiado pronto: seguir midiendo; fija la próxima fecha de revisión.
        </ChipDefRow>
        <ChipDefRow chip="KILL / ARCHIVE" tone="coral" isFirst={false}>
          Saltó un kill-signal (monetary: bajo el umbral o CAC &gt; LTV; opportunity: métrica plana;
          personal: el dueño dejó de usarla): recomienda archivar y liberar el foco.
        </ChipDefRow>
      </Card>

      <NotePanel icon="users" iconColor="var(--amber)">
        <B weight={600}>No mata por su cuenta.</B> review-launch lee, recomienda y solo escribe las
        columnas de negocio + una nota. Matar, archivar, desplegar o gastar siguen siendo{" "}
        <B weight={500}>gates humanos</B>: el bucle produce la recomendación, tú decides. Es
        consciente del retorno : una herramienta <Code>personal</Code> que usas a diario es un éxito
        aunque facture $0.
      </NotePanel>
      <NotePanel icon="grid" iconColor="var(--violet)">
        Alimenta el portfolio con columnas de negocio :Usuarios / Retorno / Veredicto: para ver
        ganadores vs zombies. Una idea matada realimenta a <Code>recommend</Code>, para que no
        vuelva a proponer la misma apuesta muerta. Puede correr a demanda, en sesión atendida como
        un job <Code>/loop</Code> (se auto-expira a los 7 días), o de forma durable vía la rutina
        semanal programada <Code>pandacorp-review-launch</Code> (
        <Code>plugin/docs/routines.md</Code>) que barre todo el portfolio lanzado: sin nadie
        presente, solo mide, registra y avisa.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: Servicios, cuentas y secretos
// ---------------------------------------------------------------------------

const SERVICE_STACK: readonly { concern: string; service: string }[] = [
  { concern: "Base de datos (Postgres)", service: "Neon" },
  { concern: "Almacenamiento de ficheros/fotos", service: "Cloudflare R2" },
  { concern: "Correo transaccional", service: "Resend" },
  { concern: "Correo marketing / lista de espera", service: "Kit" },
  { concern: "Errores", service: "Sentry" },
  { concern: "Analítica de producto", service: "PostHog" },
  { concern: "Pagos", service: "Polar" },
] as const;

function ConceptServiciosSecretos(): React.JSX.Element {
  return (
    <>
      <DocH title="Servicios, cuentas y secretos" level={2} />
      <Lead>
        Cuando una app necesita base de datos, correo, pagos o analítica, la fábrica no inventa: usa
        un <B weight={600}>stack de servicios probado</B>, un <B weight={600}>modelo de cuentas</B>{" "}
        que da aislamiento sin pesadilla operativa, y guarda los{" "}
        <B weight={600}>secretos cifrados fuera de todo repo</B>.
      </Lead>

      <DocH title="El stack de servicios (probado)" />
      <Card>
        {SERVICE_STACK.map((row, i) => (
          <KvRow key={row.service} label={row.concern} isFirst={i === 0}>
            <span style={{ fontWeight: 600, color: "var(--text)" }}>{row.service}</span>
          </KvRow>
        ))}
      </Card>

      <DocH title="El modelo de cuentas" />
      <Body>
        <B weight={600}>Por defecto: UNA cuenta/org compartida por servicio</B>, separando cada app
        por su <B weight={600}>primitivo nativo</B>. El aislamiento no viene de tener cuentas
        separadas: viene de un proyecto de Neon (= BD física aislada), un bucket de R2, un dominio
        de Resend, una org de PostHog, un producto de Polar : cada uno con su credencial. Basta para
        producción real con datos personales (GDPR).
      </Body>
      <NotePanel icon="shield" iconColor="var(--green)">
        <B weight={600}>Regla «free org SÍ, cuenta-títere NO».</B> Usar la separación que el
        proveedor ofrece (orgs de PostHog, proyectos de Neon) es legítimo. Crear varias cuentas con{" "}
        <Code>+alias</Code> para esquivar un tope del free-tier viola los términos de servicio y
        arriesga baneos que tumban apps vivas.
      </NotePanel>

      <DocH title="Los secretos · cifrados, fuera de todo repo" />
      <Card>
        <Ul>
          <li>
            <B weight={500}>Runtime</B> : tres archivos: <Code>.env.example</Code> sin valores,{" "}
            <Code>.env.local</Code> para desarrollo y <Code>.env.production</Code> para producción
            (ambos privados). Variables por servicio y destino; las locales van al final de la guía
            y desarrollo, nunca en producción. Se exporta solo el destino que corresponda, sin
            compartir credenciales de otros procesos.
          </li>
          <li>
            <B weight={500}>Almacén de máquina</B> (lo que el agente lee sin ti presente) →{" "}
            <B weight={500}>SOPS + age</B>: un fichero cifrado{" "}
            <B weight={600}>fuera de cualquier repo</B> (p. ej.{" "}
            <Code>~/.config/pandacorp/secrets/</Code>), con la clave privada <Code>age</Code> en el{" "}
            <B weight={500}>Keychain de macOS</B>. SOPS cifra solo los <i>valores</i>.
          </li>
        </Ul>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)" }}>
          <span
            aria-hidden="true"
            style={{ fontSize: "13px", verticalAlign: "-2px", color: "var(--text-2)" }}
          >
            <Icon name="lock" size="sm" />
          </span>{" "}
          Nunca van secretos al código ni al contexto de los agentes (DR-037).
        </div>
      </Card>

      <DocH title="Pagos desde Perú · Merchant of Record" />
      <Body>
        El dueño está en <B weight={600}>Perú</B>, donde Stripe directo no opera (requeriría una LLC
        en EE. UU.). Un <B weight={600}>Merchant of Record</B> es el vendedor legal: cobra
        globalmente, gestiona IVA/impuestos y compliance, y <B weight={600}>te paga en Perú</B>. El
        estándar es <B weight={600}>Polar</B> (payout vía Stripe Connect Express, ~4% + $0.40,
        enfocado a developers).
      </Body>

      <DocH title="El aviso de Vercel Pro" />
      <NotePanel icon="alert" iconColor="var(--amber)">
        Vercel Hobby (gratis) es <B weight={500}>no comercial</B>: cualquier cobro, anuncio o
        donación cuenta como comercial. Si una versión cobra, requiere{" "}
        <B weight={500}>Vercel Pro</B> ($20/mes por asiento : un asiento = toda la fábrica).{" "}
        <B weight={500}>No bloquea</B> (no es un gate): la fábrica solo AVISA en 3 momentos :al
        definir el PRD, en el blueprint y en el release (DR-035).
      </NotePanel>

      <DocH title="Push al celular en cada gate" />
      <NotePanel icon="grid" iconColor="var(--violet)">
        En cualquier punto que requiera una decisión/acción tuya (gates DR-004/005/007/008/035,
        pendientes de <Code>decide</Code>, o un signup/2FA/pago durante el aprovisionamiento), el
        agente dispara una notificación push. Llega al celular si Remote Control / la app de Claude
        está conectada, con un mensaje accionable, <B weight={500}>además</B> de dejar el pendiente
        por archivo (DR-038).
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: Los gates humanos
// ---------------------------------------------------------------------------

const HUMAN_GATES: readonly { icon: IconName; label: React.ReactNode; body: React.ReactNode }[] = [
  { icon: "bulb", label: "Selección de idea", body: "elegir qué idea avanza." },
  {
    icon: "palette",
    label: "Elección de diseño",
    body: "aprobar el diseño inicial o un rediseño amplio. Un ajuste ligero delegado al agente se registra como reversible y no espera aprobación visual.",
  },
  {
    icon: "external",
    label: "Release a producción",
    body: <>el deploy a producción (DR-004).</>,
  },
  {
    icon: "diamond",
    label: "Gastar dinero",
    body: (
      <>
        compras, planes de pago, dominios, APIs de pago. El bloqueo siempre es{" "}
        <B weight={500}>con el monto</B> (DR-005): no hay umbral automático.
      </>
    ),
  },
  {
    icon: "trash",
    label: "Borrar datos o recursos",
    body: <>datos, repos, ramas remotas o recursos cloud (DR-007).</>,
  },
  {
    icon: "arrow",
    label: "Comunicaciones externas",
    body: <>emails a usuarios, webhooks públicos, publicar en stores/marketplaces (DR-008).</>,
  },
  {
    icon: "lock",
    label: "Cambios de acceso",
    body: "permisos, roles, credenciales.",
  },
] as const;

function ConceptGatesHumanos(): React.JSX.Element {
  return (
    <>
      <DocH title="Los gates humanos" level={2} />
      <Lead>
        La fábrica es autónoma, pero hay decisiones que <B weight={600}>solo tú</B> puedes tomar:
        las que tienen consecuencias irreversibles, cuestan dinero o salen al mundo. Todo lo demás
        lo resuelve el registro de decisiones; una decisión no cubierta se escala UNA vez y se
        codifica como regla.
      </Lead>

      <DocH title="La lista completa" />
      <Card>
        {HUMAN_GATES.map((g) => (
          <div key={String(g.label)} style={{ marginBottom: "8px" }}>
            <Card>
              <IconRow icon={g.icon} iconColor="var(--violet)" title={g.label}>
                {g.body}
              </IconRow>
            </Card>
          </div>
        ))}
      </Card>

      <DocH title="Se aplican como reglas duras, no como conversación" />
      <NotePanel icon="lock" iconColor="var(--coral)">
        Estos gates se aplican como{" "}
        <B weight={600}>
          reglas <Code>deny</Code> duras
        </B>{" "}
        en <Code>.claude/settings.json</Code> + hooks deterministas, <B weight={600}>nunca</B> como
        límites dichos en la conversación: el contexto puede compactarse y perderse, un hook no.{" "}
        <B weight={500}>«Auto mode» no es una salvaguarda.</B>
      </NotePanel>

      <DocH title="Cada intervención reduce las futuras" />
      <Body>
        La otra mitad del principio:{" "}
        <B weight={600}>toda intervención humana debe reducir las futuras.</B> Cuando te escalan
        algo no cubierto, das tu respuesta y esa respuesta se codifica como regla en el registro. La
        próxima vez que aparezca el mismo caso, ya no te preguntan: el default decide. Así la
        fábrica se vuelve más autónoma con el uso, sin perder el control sobre lo que importa.
      </Body>
      <NotePanel icon="grid" iconColor="var(--violet)">
        Cada gate dispara además un <B weight={500}>push al celular</B> (DR-038): el pendiente queda
        por archivo y te llega un aviso accionable.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: El espinazo de documentos
// ---------------------------------------------------------------------------

function ConceptEspinazoDocs(): React.JSX.Element {
  return (
    <>
      <DocH title="El espinazo de documentos" level={2} />
      <Lead>
        Cada proyecto se documenta con una cadena de documentos enlazados por IDs estables. No es
        burocracia: es la <B weight={600}>trazabilidad</B> que permite saber, para cada línea de
        código, de qué requisito vino y qué criterio la verifica.
      </Lead>

      <DocH title="Qué es cada documento" />
      <Card>
        <KvRow label="PRD" isFirst>
          <Code>docs/product/prd.md</Code> : la visión, usuarios, métricas y alcance + una tabla
          VIVA de «feature landscape» (el mapa de FRDs).
        </KvRow>
        <KvRow label="FRD" isFirst={false}>
          <Code>docs/frds/frd-NN-&lt;slug&gt;/frd.md</Code> : el contrato de usuario:{" "}
          <Code>REQ-NN-MMM</Code> + <Code>AC-NN-MMM.K</Code> (EARS, testeable).
        </KvRow>
        <KvRow label="FDD" isFirst={false}>
          <Code>frd-NN-&lt;slug&gt;/fdd.md</Code> : el diseño de la feature. Condicional: solo si
          tiene UI.
        </KvRow>
        <KvRow label="Blueprint" isFirst={false}>
          dos capas: plataforma (<Code>docs/product/architecture.md</Code>, uno por proyecto) y
          feature (<Code>frd-NN-&lt;slug&gt;/blueprint.md</Code>, por FRD). Nunca se fusionan.
        </KvRow>
        <KvRow label="ADR" isFirst={false}>
          <Code>docs/adr/</Code> : decisiones técnicas a nivel de plataforma (cross-feature).
        </KvRow>
        <KvRow label="Work order" isFirst={false}>
          <Code>frd-NN-&lt;slug&gt;/work-orders/wo-NN-MMM-&lt;slug&gt;.md</Code> : una rebanada
          gruesa (una vista/capacidad); copia sus AC en línea.
        </KvRow>
      </Card>

      <DocH title="La cadena de trazabilidad" />
      <Card>
        <ChipFlow>
          <Chip tone="violet">REQ-NN-MMM</Chip>
          {RIGHT_ARROW}
          <Chip tone="violet">AC-NN-MMM.K</Chip>
          {RIGHT_ARROW}
          <Chip tone="blue">CMP-NN · IF-NN</Chip>
          {RIGHT_ARROW}
          <Chip tone="green">WO-NN-MMM</Chip>
        </ChipFlow>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          <Code>REQ</Code> requisito (en <Code>frd.md</Code>) · <Code>AC</Code> criterio de
          aceptación (EARS) · <Code>CMP/IF</Code> componente/interfaz (en <Code>blueprint.md</Code>)
          · <Code>WO</Code> work order, cuyos tests mapean de vuelta a <Code>AC-NN-MMM.K</Code>.
        </div>
      </Card>

      <DocH title="La jerarquía de fuente de verdad" />
      <Lead>
        Cuando dos documentos se contradicen, <B weight={600}>gana el de arriba</B> y se corrige el
        de abajo. Los cambios propagan upstream en ese orden.
      </Lead>
      <Card>
        <ChipFlow>
          <Chip tone="violet">FRD</Chip>
          <span style={{ color: "var(--text-3)" }}>&gt;</span>
          <Chip tone="blue">FDD</Chip>
          <span style={{ color: "var(--text-3)" }}>&gt;</span>
          <Chip tone="blue">design-tokens</Chip>
          <span style={{ color: "var(--text-3)" }}>&gt;</span>
          <Chip tone="slate">blueprint</Chip>
          <span style={{ color: "var(--text-3)" }}>&gt;</span>
          <Chip tone="slate">work order</Chip>
        </ChipFlow>
      </Card>

      <DocH title="La disciplina de las dos escrituras" />
      <Card>
        <Body size="13px" margin="0 0 8px">
          Documentar un cambio son <B weight={600}>dos cosas, siempre</B>:
        </Body>
        <Ul>
          <li>
            <B weight={500}>Actualizar el documento canónico</B> (la verdad de ahora) : el que{" "}
            <i>posee</i> ese hecho.
          </li>
          <li>
            <B weight={500}>Registrar la decisión</B> en <Code>docs/decision-log.md</Code> (la
            historia) : fecha, qué, por qué, enlazando el documento tocado.
          </li>
        </Ul>
        <Divider />
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          El canónico responde «¿qué es verdad ahora?»; el log, «¿cómo llegamos aquí y por qué?».
          Hacen falta los dos: el FRD solo pierde el porqué; el log solo deja el FRD mintiendo. Un
          cambio de comportamiento <B weight={500}>no está hecho</B> sin su FRD actualizado{" "}
          <B weight={500}>y</B> su entrada de decision-log.
        </div>
      </Card>
      <NotePanel icon="folder" iconColor="var(--violet)">
        La estructura es <B weight={500}>feature-céntrica</B> (DR-049): una capa fina de producto +
        un módulo autocontenido por feature. Las carpetas aparecen bajo demanda. La Documentación de
        Mission Control refleja esta misma disciplina (DR-046). <Code>NN</Code> es el número de la
        carpeta del FRD y no cambia una vez asignado; el nombre legible vive en el slug, no en el
        ID.
      </NotePanel>
      <DocH title="Patrón prohibido: docs/proposals/ en un proyecto" />
      <Card>
        <Body size="13px" margin="0 0 8px">
          Un proyecto <B weight={600}>nunca</B> tiene una carpeta <Code>docs/proposals/</Code>: ese
          patrón solo existe en el repo de la fábrica, para sus RFCs. Un archivo ahí es invisible
          para el motor de build y para la cola de cambios de Mission Control, así que nunca se va a
          procesar.
        </Body>
        <div style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.6 }}>
          Un cambio pendiente siempre va a <Code>.pandacorp/inbox/changes/</Code>, como borrador
          validado con <Code>card check</Code> si solo quieres anotarlo. Para construir usa{" "}
          <Code>/pandacorp:implement</Code>: no crees un documento de propuesta dentro de{" "}
          <Code>docs/</Code>.
        </div>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: Tu perfil
// ---------------------------------------------------------------------------

function ConceptTuPerfil(): React.JSX.Element {
  return (
    <>
      <DocH title="Tu perfil · cómo personaliza la fábrica" level={2} />
      <Lead>
        La fábrica se personaliza para ti. Un perfil tuyo :intereses, activos y apetito: hace que
        las ideas que te propone encajen contigo en vez de ser genéricas. Vive en{" "}
        <Code>factory/profile.md</Code> (personal, gitignored).
      </Lead>

      <DocH title="El onboarding lo arranca" />
      <Body>
        <Code>/pandacorp:onboarding</Code> es el primer paso al clonar la fábrica. Te entrevista a
        fondo :nombre, objetivos, intereses, hobbies, gustos, <B weight={600}>activos/palancas</B>,
        apetito de monetización, tipos de proyecto y cómo trabajas: y guarda el perfil en{" "}
        <Code>factory/profile.md</Code>. Puede arrancarlo desde tus conversaciones pasadas. Nunca
        inventa datos: lo que no digas, lo deja vacío.
      </Body>

      <DocH title="Lentes rotativos y dos fases en discover" />
      <Lead>
        <Code>/pandacorp:discover</Code> no busca a ciegas ni te entrega memos que no pediste: caza
        con 2-3 lentes rotativos y tu gusto entra ANTES del gasto (DR-039, rediseño 2026-07-01).
      </Lead>
      <Card>
        <KvRow label="Fase 1" isFirst>
          <B weight={500}>Barrido teaser</B> (barato y ancho): lentes de caza : app-enhancement
          (quejas de apps conocidas → extensiones), tus otras identidades, own-itch/QoL, challenger
          de incumbentes (rebuild AI-first / unbundling 80-20) : y 8-12 teasers presentados como un{" "}
          <B weight={500}>widget de decisión inline</B>, cada uno con el problema, la solución
          propuesta y una primera lectura de viabilidad técnica, sobre evidencia de fuentes
          verificadas (playbook sources.md).
        </KvRow>
        <KvRow label="Fase 2" isFirst={false}>
          <B weight={500}>Deep-dive</B> (caro y estrecho): tú eliges los 2-3 que te chispean y solo
          esos pasan por los gates duros :incluido un{" "}
          <B weight={500}>spike de viabilidad técnica</B> que confirma que el dato/capacidad crítica
          se puede conseguir antes de construir: y el memo-pitch. Tus reacciones al resto se
          destilan como patrones de atracción/rechazo en tu perfil (DR-053).
        </KvRow>
      </Card>
      <NotePanel icon="layers">
        Un lente cuyo dolor tu propio tablero ya saturó (hoy: el coleccionista) queda en descanso. Y
        tus comentarios y DMs de TikTok son la fuente #1 que el agente no puede leer: cuando pegas
        los temas que se repiten, entran como semillas. El criterio dual se honra: no descarta una
        idea alineada por monetizar poco, ni una idea general brillante por no ser «tu tema».
      </NotePanel>

      <DocH title="recommend usa la misma lógica dual" />
      <Body>
        <Code>/pandacorp:recommend</Code> arma el ranking ponderando, además del score: alineación
        con el perfil, <B weight={500}>tipo de retorno</B> (monetario, de oportunidad o personal;
        pesado por tu apetito), balance de portfolio y quick wins. Lo presenta en{" "}
        <B weight={500}>dos bloques</B>: «Mejores apuestas» y «Alineadas contigo».
      </Body>

      <DocH title="El perfil se mantiene vivo solo (DR-053)" />
      <NotePanel icon="rotate" iconColor="var(--violet)">
        El perfil <B weight={600}>no es un formulario de una sola vez</B>: es un documento vivo.
        Cuando revelas un hecho personal y durable sobre ti en cualquier conversación, el agente lo
        escribe/actualiza en el perfil (lee primero, deduplica, nunca duplica). El destino es
        siempre <Code>factory/profile.md</Code>. No te pide permiso para anotar un hecho personal.
      </NotePanel>
      <NotePanel icon="layers">
        El perfil del dueño es un plano distinto de la <B weight={500}>memoria de ingeniería</B> (
        <Code>factory/memory/</Code>, lecciones reutilizables) y del{" "}
        <B weight={500}>decision-log</B> (historia). No se mezclan.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// CONCEPT: Operar desde cualquier agente (multi-runtime)
// ---------------------------------------------------------------------------

function ConceptMultiRuntime(): React.JSX.Element {
  return (
    <>
      <DocH title="Operar desde cualquier agente" level={2} />
      <Lead>
        Desde 2026-07-04 (DR-113) la fábrica no vive casada con Claude Code: puedes abrir panda-corp
        :o cualquier proyecto: en la app de <B weight={600}>Codex</B> (o su CLI, Cursor, OpenCode) y
        leer, editar y construir con las mismas reglas, los mismos skills y el mismo estado
        (DR-133). Nadie elige runtime con un switch:{" "}
        <B weight={600}>cada herramienta se auto-selecciona por lo que es capaz de leer</B>.
      </Lead>

      <DocH title="Dos puertas, un núcleo" />
      <Lead>
        Piensa en un edificio con dos puertas que llevan al mismo taller. Cada puerta tiene su capa
        propia; ambas abren al mismo conjunto de ficheros.
      </Lead>
      <Card>
        <MultiRuntimeDiagram />
      </Card>
      <NotePanel icon="lock" iconColor="var(--green)">
        <B weight={600}>Codex y Claude Code: acceso completo.</B> Desde el 2026-10-20 (DR-133),
        ambos pueden ejecutar todos los skills y escribir documentación, work orders y estado. La
        restricción DR-120 queda sustituida. Un solo escritor por proyecto y relevo en un punto
        seguro.
      </NotePanel>
      <NotePanel icon="clock" iconColor="var(--amber)">
        <B weight={600}>Permiso no significa automatización certificada.</B> Ambos runtimes usan{" "}
        <Code>pandacorp-build.mjs</Code> con sus trabajadores locales. Sin programación disponible,
        la ejecución sigue atendida y secuencial; no se promete ejecución nocturna sin evidencia.{" "}
        <Code>drive</Code> coordina el mismo run mediante epoch y reparte nuevas tareas entre las
        herramientas aptas, conservando la herramienta y sesión de cada ejecución en curso. No toma
        un run ajeno sin autorización. La autenticación real, su supervivencia nocturna y las
        notificaciones requieren prueba real.
      </NotePanel>
      <DocH title="Qué funciona igual y qué depende del runtime" />
      <Lead>
        La regla es honesta: donde un mecanismo no porta, la gobernanza sigue vinculando como
        instrucción. Un runtime más débil es más lento y más manual,{" "}
        <B weight={600}>nunca menos correcto</B>. El detalle completo vive en el estándar{" "}
        <Code>factory/standards/agent-portability.md</Code> (reglas PORT-1…6).
      </Lead>
      <Card>
        <div style={{ overflowX: "auto" }}>
          <RuntimeComparison />
        </div>
      </Card>

      <DocH title="Single source of truth · qué es enlace, qué es generado" />
      <Lead>
        Una sola fuente por cosa; lo demás es symlink, import o artefacto generado. Las copias
        derivadas están automatizadas y el gate las compara con su fuente.
      </Lead>
      <Card>
        <div style={{ overflowX: "auto" }}>
          <SourceOfTruthMap />
        </div>
      </Card>
      <NotePanel icon="branch" iconColor="var(--violet)">
        <B weight={600}>La capa derivada ya no depende del ritual.</B> Desde 2026-07-04 el gate{" "}
        <Code>check-derived-drift.sh</Code> (hook de Stop en el repo de la fábrica) verifica en cada
        sesión que los TOML generados coinciden con sus fuentes, que ambos manifests del plugin
        llevan la misma versión y que el symlink <Code>.agents/skills</Code> resuelve. Deriva
        detectada = la sesión no puede declararse terminada hasta regenerar. El CI de la fábrica usa
        un ledger de prueba vacío para esta verificación. También comprueba que <Code>bug</Code> e{" "}
        <Code>iterate</Code> deleguen en <Code>implement</Code>, que protege las sesiones de
        construcción activas.
      </NotePanel>

      <DocH title="Telemetría: dos transportes, un idioma" />
      <Lead>
        Claude conserva <Code>~/.claude/dashboard-events.ndjson</Code>; Codex escribe su propio{" "}
        <Code>~/.codex/dashboard-events.ndjson</Code>. Mission Control lee ambos y los normaliza con
        el vocabulario único de <Code>plugin/runtime/event-vocabulary.json</Code>, conservando los
        nombres visuales de La Fragua. El feed deduplica replays exactos por <Code>event_id</Code>.
        Para XP/logros, la identidad semántica es solo higiene: un hecho durable entra al ledger v2
        únicamente cuando un oráculo canónico de archivos, Git o artefactos lo confirma. Los eventos
        nunca deciden fase, work order ni build: esos hechos siguen viniendo de archivos canónicos.
      </Lead>
      <NotePanel icon="link" iconColor="var(--violet)">
        El estado del plugin también separa puertas: Claude y Codex tienen veredictos de cache
        instalado independientes. Que una esté al día no demuestra nada sobre la otra.
      </NotePanel>

      <DocH title="Si modificas algo, ¿qué debes tocar?" />
      <Lead>
        Para que un cambio funcione en ambas puertas, esto es lo mínimo que hay que hacer en cada
        caso.
      </Lead>
      <Card>
        <ModificationGuide />
      </Card>
      <NotePanel icon="shield" iconColor="var(--amber)">
        <B weight={600}>Enforcement en Codex tiene dos estados.</B> La política, los adaptadores y
        las proyecciones de hooks/config ya están certificados en fuente. Hasta instalar el plugin,
        revisar sus definiciones y darles trust en una sesión real, AGENTS.md sigue siendo el piso
        vinculante y no se reclama enforcement activo; nunca se salta el trust. Los permisos
        completos de DR-133 no eliminan los controles de seguridad, revisión ni verificación.
      </NotePanel>

      <DocH title="Cómo probar que funciona" />
      <NumberedTrail
        steps={[
          {
            title: <>Codex, en frío</>,
            body: (
              <>
                Abre panda-corp en la app de Codex → debe hablarte en <B weight={500}>español</B> y
                descubrir los skills del catálogo activo (<Code>/skills</Code>).
              </>
            ),
          },
          {
            title: <>Codex, acceso completo</>,
            body: (
              <>
                Pídele que actualice un FRD o una work order: debe aplicar el skill y sus gates,
                guardar la documentación y verificarla. <Code>implement</Code> usa sus herramientas
                nativas con un solo escritor; si falta automatización, continúa en la sesión.
              </>
            ),
          },
          {
            title: <>Claude, su motor nativo</>,
            body: (
              <>
                El build corre vía <Code>/pandacorp:implement</Code> con el CLI común, las mismas
                verificaciones y revisión independiente. Una sesión sin programación permanece
                atendida.
              </>
            ),
          },
        ]}
      />
    </>
  );
}

// ---------------------------------------------------------------------------
// GUIDE: Adoptar un proyecto que ya tienes
// ---------------------------------------------------------------------------

function GuideAdoptar(): React.JSX.Element {
  return (
    <>
      <DocH title="Adoptar un proyecto que ya tienes" level={2} />
      <Lead>
        ¿Tienes un proyecto que NO nació del handoff de Pandacorp :externo, brownfield: y quieres
        meterlo bajo la fábrica? Para eso está <Code>/pandacorp:adopt</Code>: el espejo brownfield
        de <Code>scaffold</Code>. En vez de crear un proyecto vacío,{" "}
        <B weight={600}>envuelve lo que ya existe</B>. Se corre <B weight={600}>DENTRO</B> de la
        carpeta del proyecto.
      </Lead>
      <NumberedTrail
        steps={[
          {
            title: <>Tocar un proyecto existente = gate humano</>,
            body: (
              <>
                adopt presenta el <B weight={500}>plan de adopción</B> y espera tu OK antes de
                escribir nada (DR-045, DR-038).
              </>
            ),
          },
          {
            title: <>El código da solo un techo, no la fase</>,
            body: (
              <>
                Inspecciona stack, estructura, <Code>git log</Code> y <Code>git remote</Code> para
                un <B weight={500}>techo candidato</B> (una cota superior): deploy vivo →{" "}
                <Code>release</Code>
                {"; sin deploy → "}
                <Code>architecture</Code> (adopt no emite work orders, nunca{" "}
                <Code>implementation</Code>). Declara el techo y su evidencia.
              </>
            ),
          },
          {
            title: <>La fase se DERIVA de gates de calidad documental (DR-119)</>,
            body: (
              <>
                Adopt ya no <B weight={500}>estampa</B> la fase del código: corre :una vez, de abajo
                arriba hasta el techo: las <B weight={500}>mismas baterías</B> que los skills de
                cada fase (producto: contradicciones DR-116 + sin <Code>[NEEDS CLARIFICATION]</Code>{" "}
                + campos agent-critical; diseño: axe-core + Playwright + entregables + lectura
                anti-omisión §1c). La <B weight={500}>primera batería que falla topa la fase</B>. La
                readiness de arquitectura se difiere a <Code>/pandacorp:architecture</Code>. Los
                huecos se reportan <B weight={500}>por fase</B>.
              </>
            ),
          },
          {
            title: <>Cierre según la fase derivada</>,
            body: (
              <>
                Fase <B weight={500}>manual</B> (product/design/architecture) → escribe{" "}
                <Code>phase</Code> + <Code>advance_pending: true</Code> y para (DR-032). App{" "}
                <B weight={500}>viva</B> (<Code>release</Code>) → mantiene{" "}
                <Code>phase: release</Code> (no se degrada el tablero) y cada batería fallida se
                anota como tarjeta draft validada con card check, enrutando a{" "}
                <Code>/pandacorp:design</Code> + <Code>/pandacorp:review-launch</Code>. Tras tu
                confirmación, adopt puede{" "}
                <B weight={500}>ofrecerte lanzar ese siguiente skill en la misma conversación</B>{" "}
                (un solo salto, nunca directo a <Code>/pandacorp:implement</Code>) : solo lo lanza
                si respondes que sí.
              </>
            ),
          },
          {
            title: <>Inyecta el overlay SIN pisar</>,
            body: (
              <>
                Conserva las instrucciones existentes al migrarlas a <Code>AGENTS.md</Code>.{" "}
                <Code>CLAUDE.md</Code> queda como import de una línea. Si existe{" "}
                <Code>CLAUDE.local.md</Code>, se requiere reconciliarlo antes de continuar.
              </>
            ),
          },
          {
            title: <>Reconstruye docs as-built mínimas</>,
            body: (
              <>para que el proyecto tenga la documentación base que el resto de skills esperan.</>
            ),
          },
          {
            title: <>Registra en la fábrica: ficha (Tablero) y Portafolio, ambas siempre</>,
            body: (
              <>
                Crea <B weight={500}>siempre</B> una <B weight={500}>ficha de idea retroactiva</B> (
                <Code>factory/ideas/&lt;slug&gt;.md</Code>, <Code>status: in-pipeline</Code>) y la
                copia a <Code>.pandacorp/idea-origin.md</Code> : esa ficha es lo que hace que el
                proyecto salga en el <B weight={500}>Tablero</B>. Añade también la fila a{" "}
                <Code>factory/portfolio.md</Code> <B weight={500}>en el momento de adoptar</B>, sea
                cual sea la fase inferida : igual que <Code>scaffold</Code>/<Code>spec</Code> la
                registran al nacer.
              </>
            ),
          },
          {
            title: <>Handoff a los skills normales</>,
            body: (
              <>
                Desde ahí operas el proyecto como cualquier otro: <Code>/pandacorp:iterate</Code>,{" "}
                <Code>/pandacorp:implement</Code>, <Code>/pandacorp:release</Code>…
              </>
            ),
          },
        ]}
      />
      <NotePanel icon="link" iconColor="var(--violet)">
        Tras adoptar, el proyecto aparece de inmediato en el <B weight={600}>Tablero</B> de Mission
        Control (por su ficha) y también en el <B weight={600}>Portafolio</B> (por su fila), con su
        fase inferida, igual que un proyecto nacido del handoff. El Tablero (fichas) y el Portafolio
        (<Code>portfolio.md</Code>) son dos lecturas distintas, por eso todo proyecto necesita su
        ficha para salir en el Tablero; la ficha guarda en <Code>project:</Code> la ruta que
        entiende <Code>resolveProjectPath</Code> (relativa a la raíz de la fábrica:{" "}
        <Code>../slug</Code> para un repo hermano, o <Code>slug</Code> si vive dentro de la fábrica;
        o absoluta), y ambos la resuelven con el mismo helper para no desincronizarse.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// GUIDE: Documentar cambios hechos a mano (el flujo inverso)
// ---------------------------------------------------------------------------

function GuideSync(): React.JSX.Element {
  return (
    <>
      <DocH title="Documentar cambios hechos a mano" level={2} />
      <Lead>
        ¿Editaste el código directamente :para ir rápido, para verlo cambiar en vivo: sin pasar por{" "}
        <Code>/spec</Code>, <Code>/design</Code>, <Code>/implement</Code> o <Code>/implement</Code>?
        El código se adelantó a los documentos. <Code>/pandacorp:sync</Code> es el{" "}
        <B weight={600}>flujo inverso</B>: del <B weight={600}>código a los documentos</B>, no al
        revés. Es <Code>/pandacorp:iterate</Code> al revés, y se corre <B weight={600}>DENTRO</B>{" "}
        del proyecto.
      </Lead>
      <NumberedTrail
        steps={[
          {
            title: <>El código es el oráculo: documenta, no verifica</>,
            body: (
              <>
                No puede saber si un cambio es <B weight={500}>correcto</B>, solo describir lo que
                el código hace. Por eso lo que escribe se marca{" "}
                <B weight={500}>reconciled-from-code</B> (como las docs as-built de{" "}
                <Code>/adopt</Code>), nunca como diseño autorizado.
              </>
            ),
          },
          {
            title: <>Con contexto, o en frío (auditoría completa)</>,
            body: (
              <>
                Si la conversación ya tiene los cambios, parte de ahí (pero verifica el diff real).
                Sin contexto hace una <B weight={500}>auditoría completa</B>: recorre toda la app
                contra los docs y encuentra todos los gaps.
              </>
            ),
          },
          {
            title: <>La dirección decide la acción</>,
            body: (
              <>
                Solo documenta lo que el código hace de <B weight={500}>más</B>. Si el doc tiene
                razón, no lo degrada: un <B weight={500}>bug</B> (el código contradice un doc
                correcto) se deriva a <Code>/pandacorp:implement</Code>; una feature{" "}
                <B weight={500}>documentada pero no construida</B>, se marca pendiente. La
                especificación nunca se rebaja para describir un código roto.
              </>
            ),
          },
          {
            title: <>Exhaustivo: toda la cascada, en ambos árboles</>,
            body: (
              <>
                Un cambio de comportamiento toca el <Code>FRD</Code> <B weight={500}>y</B> su work
                order <B weight={500}>y</B> el <Code>fdd</Code>; arquitectura → blueprint + ADR; UI
                → fdd + tokens. Barre <Code>docs/</Code> y <Code>.pandacorp/</Code>. Nada se queda
                sin documentar.
              </>
            ),
          },
          {
            title: <>Gate de intención (lo decides tú)</>,
            body: (
              <>
                Te muestra el plan y clasificas cada divergencia: <B weight={500}>documentar</B> ·
                actualizar-doc · es-bug · pendiente · experimento. Es el único sitio donde se
                distingue un bug de un cambio deliberado.
              </>
            ),
          },
          {
            title: <>Dos capas y un espejo externo con procedencia</>,
            body: (
              <>
                Cada cambio actualiza el doc dueño <B weight={500}>y</B> registra la entrada en{" "}
                <Code>docs/decision-log.md</Code> (el «porqué» se te pregunta). Solo si existe
                procedencia de un espejo externo de diseño y cambió el sistema compartido, sync{" "}
                <B weight={500}>avisa y ofrece</B> re-sincronizar vía <Code>/design-sync</Code>.
                Nunca publica automáticamente; el repo sigue siendo la fuente de verdad.
              </>
            ),
          },
        ]}
      />
      <NotePanel icon="back" iconColor="var(--violet)">
        Complementa a <Code>/pandacorp:implement</Code>: <B weight={600}>sync</B> documenta lo que
        el código hizo de <B weight={600}>más</B>; <Code>implement</Code> arregla lo que el código
        hace de <B weight={600}>menos</B>.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// GUIDE: Cómo pedir un cambio
// ---------------------------------------------------------------------------

function GuideCambio(): React.JSX.Element {
  return (
    <>
      <DocH title="Cómo pedir un cambio" level={2} />
      <Lead>
        <Code>/pandacorp:implement</Code> es la puerta única para construir una feature, un ajuste,
        un bug o un hito. Describe el resultado en lenguaje normal; el agente de la conversación
        elige la ruta de preparación y el CLI fija el alcance antes de construir. Los skills no se
        llaman entre sí.
      </Lead>
      <Card>
        <Ul>
          <li>
            <B>Construir ahora:</B> la petición conversada se fija en una tarjeta citada. Un FRD o
            una tarjeta nombrados delimitan el objetivo; sin objetivo, se construye el plan
            pendiente.
          </li>
          <li>
            <B>UI con diseño acordado o existente:</B> se implementa y documenta ese diseño sin
            rediseñarlo. La tarjeta conserva la fuente en <Code>design_source</Code> y las citas o
            archivos en <Code>design_refs</Code>.
          </li>
          <li>
            <B>UI sin diseño y «encárgate de todo»:</B> el agente hace primero diseño ligero y luego
            implementación. Reutiliza tokens y <Code>DESIGN.md</Code>, entrega solo el delta de FDD
            y mock de la pieza y registra su decisión como reversible. No espera aprobación visual:
            puedes iterar después. Antes de iniciar el run, la conversación guarda ese delta en un
            commit documental del checkout fuente; design no hace commits. El motor comprueba que
            los archivos, incluidas las imágenes, coinciden exactamente con esa revisión y están
            presentes en su copia de construcción. Durante un run activo, el diseñador entrega los
            cambios por el informe de su unidad.
          </li>
          <li>
            <B>Cambio sin UI:</B> va directo a implementación, sin paso de diseño.
          </li>
          <li>
            <B>Diseño ligero o completo:</B> un modal, sección o ajuste de página usa el modo ligero
            de <Code>/pandacorp:design</Code>, sin gate global, freeze completo ni cambio de fase.
            La primera iteración y los rediseños amplios conservan el modo completo y su aprobación
            visual.
          </li>
          <li>
            <B>Documentación por especialistas:</B> producto prepara FRD y criterios de aceptación;
            arquitectura prepara blueprint, ADR, modelo y órdenes de trabajo. El diseñador solo
            completa el diseño que falta después de planificar las unidades. Cada orden conserva su
            clasificación de UI o backend: una tarjeta mixta no convierte todo en UI. El backend
            independiente avanza mientras se diseña la UI pendiente. El planificador y quien
            programa reciben las mismas referencias visuales, comprobadas en su checkout. Si una
            unidad de UI ya en cola pierde su fuente, recibe un paso de diseño ligero antes de
            construir; las unidades independientes siguen avanzando.
          </li>
          <li>
            <B>Trabajo directo:</B> puedes pedir «hazlo directo sin Pandacorp». El agente respeta
            esa ruta y mantiene la documentación y verificación proporcionales al cambio.
          </li>
          <li>
            <B>Anotarlo para después:</B> se escribe una tarjeta <Code>draft</Code> en{" "}
            <Code>.pandacorp/inbox/changes/</Code>. La sesión ejecuta{" "}
            <Code>
              node &lt;factory&gt;/plugin/scripts/pandacorp-build.mjs card check &lt;ruta&gt;
            </Code>{" "}
            y termina sin construir.
          </li>
          <li>
            <B>Alcance cerrado:</B> el motor no drena la cola ni incorpora otros pedidos durante el
            run. Las tarjetas son un formato de archivo, no otra puerta de ejecución.
          </li>
          <li>
            <B>Objetivo explícito:</B> <Code>/pandacorp:implement frd-05-settings</Code> o{" "}
            <Code>/pandacorp:implement change:mc-fix-pagination</Code>. Las dependencias deben estar
            verificadas.
          </li>
          <li>
            <B>Reanudar:</B> <Code>/pandacorp:implement --resume &lt;run-id&gt;</Code>. Los motores
            internos de planificación se eligen dentro del flujo; no son comandos de construcción
            separados.
          </li>
        </Ul>
      </Card>
      <NotePanel>
        Si el build te hace una pregunta, responde con <Code>/pandacorp:decide &lt;id&gt;</Code>.
        Producción, gasto, borrado y comunicaciones externas conservan sus gates humanos.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// WORKFLOWS: pandacorp-backlog : el motor de drenado del backlog
// ---------------------------------------------------------------------------

function WorkflowBacklog(): React.JSX.Element {
  return (
    <>
      <DocH title="pandacorp-backlog : el motor de drenado del backlog" level={2} />
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "10px" }}>
        <Chip tone="violet">
          <Code>/pandacorp:implement-backlog</Code> (sin argumentos)
        </Chip>
        <Chip tone="slate">corre en la fábrica</Chip>
        <Chip tone="green">reanudable</Chip>
      </div>
      <Lead>
        Drena el backlog de la fábrica (<Code>factory/backlog/BL-*.md</Code>) de forma determinista:
        mide cada ítem, lanza un subagente por ítem EN PARALELO (cada uno aislado en su propio
        worktree), y luego los mergea a main <B weight={600}>de uno en uno</B>, con un validador
        entre cada merge. Antes esto lo improvisaba el skill a mano; ahora es una cinta.
      </Lead>

      <Body>
        Este workflow solo mantiene las herramientas de la fábrica. Para construir un proyecto, usa{" "}
        <Code>/pandacorp:implement</Code> y el CLI común.
      </Body>

      <NotePanel icon="home" iconColor="var(--violet)">
        Como un taller de reparación: cada coche averiado entra a su propia bahía (worktree) con un
        mecánico del tamaño del trabajo (haiku para lo trivial, sonnet lo normal, opus lo difícil),
        y todos trabajan a la vez. Pero por la única puerta de salida sale UN coche cada vez (merge
        serializado), y se vuelve a inspeccionar antes de dejar salir al siguiente. Si uno no pasa
        la inspección, se devuelve a la bahía y sale el resto.
      </NotePanel>

      <DocH title="Por qué el merge es de uno en uno" />
      <Body>
        El fan-out del trabajo es paralelo, pero el merge NO: dos merges a la vez se pisarían justo
        en los sitios calientes (la versión del plugin, el decision-log, el contador del README).
        Serializar el merge y correr el validador entre cada uno es exactamente lo que un modelo
        improvisa mal : por eso está soldado en código.
      </Body>

      <DocH title="Modo un-ítem vs drenar-todo" />
      <Body>
        Con un id (<Code>/pandacorp:implement-backlog BL-0007</Code>) el skill arregla ESE ítem
        directo, en la conversación, sin workflow. Sin argumentos, lanza este motor y drena todo el
        backlog abierto.
      </Body>

      <DocH title="Cómo retoma" />
      <Body>
        Natural: el estado es el <Code>status</Code> del frontmatter de cada BL. Relanzar
        re-escanea; los <Code>done</Code> ya no entran. Un ítem que se atasca queda{" "}
        <Code>doing</Code> con su razón, nunca se pierde.
      </Body>

      <NotePanel icon="alert" iconColor="var(--amber)">
        <B weight={600}>Nota de ingeniería.</B> Al validar este motor se aprendió algo: los agentes
        de tier bajo (haiku) tienden a "derivar" al repositorio de su directorio de sesión aunque el
        prompt lleve rutas absolutas. La solución fue un preámbulo ANCHOR en TODOS los prompts
        (mismo patrón que el motor de build) + verificar la propiedad del worktree tras crearlo.
        Determinismo también es blindar al agente contra su propio contexto.
      </NotePanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// Registry: slug → render function
// ---------------------------------------------------------------------------

/**
 * Map of Manual page slug → React renderer. Keys are the authored content slugs
 * (content/manual/<group>/<slug>.md). A slug absent here falls back to the
 * markdown reader in DocReader.
 */
const MANUAL_PAGE_COMPONENTS: Record<string, () => React.JSX.Element> = {
  // Tutorial
  bienvenida: ManualLanding,
  "como-empezar": ManualQuickstart,
  // Guides (prototype's 7 + audit-gap additions)
  "g-cambio": GuideCambio,
  "g-capturar": GuideCapturar,
  "g-handoff": GuideHandoff,
  "g-modo": GuideModo,
  "g-feedback": GuideFeedback,
  "g-probar": GuideProbar,
  "g-traspaso": GuideTraspaso,
  "g-plugin": GuidePlugin,
  "g-adoptar": GuideAdoptar,
  "g-sync": GuideSync,
  // Concepts
  "que-es-pandacorp": ConceptQueEs,
  "el-pipeline": ConceptPipeline,
  "el-equipo": ConceptEquipo,
  "estandares-y-reglas": ConceptEstandares,
  "arquitectura-del-sistema": ConceptArquitectura,
  "mission-control-por-dentro": ConceptCockpit,
  "estado-y-archivos": ConceptEstado,
  "hooks-gates-seguridad": ConceptHooks,
  "stacks-golden-paths": ConceptStacks,
  "construccion-desatendida": ConceptDesatendida,
  "el-plugin": ConceptPlugin,
  autoaprendizaje: ConceptAutoaprendizaje,
  // Concepts : audit-gap additions
  "el-arco-economico": ConceptArcoEconomico,
  "despues-de-lanzar": ConceptDespuesDeLanzar,
  "servicios-cuentas-secretos": ConceptServiciosSecretos,
  "los-gates-humanos": ConceptGatesHumanos,
  "espinazo-de-documentos": ConceptEspinazoDocs,
  "tu-perfil": ConceptTuPerfil,
  "multi-runtime": ConceptMultiRuntime,
  "vault-y-respaldos": ConceptVault,
  // Workflows
  "wf-pandacorp-backlog": WorkflowBacklog,
};

/**
 * Resolve a Manual page renderer by slug, or null when none is registered
 * (the caller then falls back to the markdown reader).
 */
export function getManualPageComponent(slug: string): (() => React.JSX.Element) | null {
  return MANUAL_PAGE_COMPONENTS[slug] ?? null;
}

/** Every slug that has a bespoke renderer (each needs a matching `.md` index stub). */
export function manualPageSlugs(): readonly string[] {
  return Object.keys(MANUAL_PAGE_COMPONENTS);
}
