/** Worker bindings. D1Database is an ambient workers-types global; only the data layer touches it. */
export interface Env {
  DB: D1Database;
}
