const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./nativeShell-iZAF2viI.js","./core-CX3CIqD4.js","./rolldown-runtime-QQ38H6s1.js","./agentLink-CjbtXBIQ.js","./tauriDriver-Llx5zIoZ.js","./virtual_pwa-register-B7mO8a2_.js","./App-CrfVPev9.js","./react-0ncFyfDz.js","./CuadraProvider-HmiFH66U.js","./lib-CkMMtj_9.js","./ui-CGS50Csa.js","./piggy-bank-X8XzFhBw.js","./ui-DlBktWpk.css","./hooks-B2_ZdDvO.js","./spaceProfile-CXVeBW0i.js","./collect-DukeCbcg.js","./key-round-EmNm2_RL.js","./save-DK0Hhhbz.js","./errorMessage-DPUqvyJb.js","./links-BKZqigX8.js","./txFilterUrl-CkccooYv.js","./useAsked-Dyjgaxqu.js","./useReversible-D1-Pq4XQ.js","./repeat-ChbZfCzf.js","./who-BDrKKRXy.js","./file-up-BlOSw-rr.js","./rows-3-BqVfhY6f.js","./notebook-pen-D-C6G5na.js","./file-text-CzHjoDWx.js","./rotate-cw-DaTmU2dI.js","./tags-B-cByuRC.js","./breakpoint-BadtU6Tx.js","./data-YGjcNxIT.js","./period-DWjQLyJ2.js","./entities-DlSGneCT.js","./calculator-C53CeAoI.js","./receipt-CTdogljK.js","./user-round-tXsVgBcD.js","./blockText-DxrsMBFO.js","./dueText-BPb5luUU.js","./navigation-ry7HzKGW.js","./ProgramMark-Ccp7mL5o.js","./ProgramMark-7igapWfT.css","./words-zWXxo-Ir.js","./ruleWords-DFIRKWxB.js","./changes-CTSJ7OBb.js","./ChangeHistory-Cc2Ij-BI.js","./record-DSXszxOX.css","./warningText-BqPTS9Bt.js","./ProposalCard-U4bs_y5H.js","./edit-DCcHPjLw.js","./Ink-CSnczAY3.js","./undo-2-C0ex-Lsq.js","./useUndoGroup-C_vrL7Fx.js","./useCuadraMutation-Ds3CBUT_.js","./moments-YN67aCQ2.js","./categories-BlzqvQgZ.js","./marks-Bhcqw7Sy.js","./funnel-ChABJiH2.js","./App-DRAj0OE7.css"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-QQ38H6s1.js";import{Pr as t,S as n,di as r,fi as i,ri as a}from"./ui-CGS50Csa.js";import{i as o,n as s,r as c,t as l}from"./react-0ncFyfDz.js";import{B as u,Hr as d,Ir as f,Ur as p,Vr as m,Wr as h,j as g,o as _,sr as ee}from"./core-CX3CIqD4.js";import{A as v,c as y}from"./piggy-bank-X8XzFhBw.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var b=e(o(),1),x=s(),te=RegExp(`(?:^|[\\s:])(workspace_mismatch|seq_not_reserved|immutable_column|field_type_immutable|field_value_type_mismatch|delete_forbidden|audit_append_only|seq_decrease|options_require_list_field|period_closed|invoice_issued|statement_done|movement_reconciled|split_mismatch|tax_not_applicable|schedule_invalid|san_invalid)\\s*$`),S=class extends Error{resultCode;name=`SqlError`;constructor(e,t=null){super(e),this.resultCode=t}},C=class extends Error{code;details;name=`DataError`;constructor(e,t=e,n){super(t),this.code=e,this.details=n}};function ne(e){let t=te.exec(e);return t?t[1]:null}function re(e){if(e instanceof d||e instanceof C)return e;let t=e instanceof Error?e.message:String(e),n=ne(t);return n?new d(n,{sqliteMessage:t}):e instanceof S?e:new S(t,ie(e))}function ie(e){if(typeof e!=`object`||!e)return null;let t=e;return typeof t.resultCode==`number`?t.resultCode:typeof t.errcode==`number`?t.errcode:null}var ae=[{version:1,name:`init`,sql:`-- src/data/migrations/001_init.sql
-- Requiere SQLite >= 3.45 (STRICT, RETURNING, ->>, json_valid). PRAGMA foreign_keys lo pone el adaptador.

CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  checksum    TEXT NOT NULL,              -- sha-256 hex del .sql aplicado
  applied_at  TEXT NOT NULL
) STRICT;

-- Ajustes de instalación (scope_id = '') y por espacio (scope_id = workspaces.id).
-- Va primero porque los triggers consultan sys.maintenance.
CREATE TABLE settings (
  scope_id    TEXT NOT NULL DEFAULT '',
  key         TEXT NOT NULL CHECK (length(key) BETWEEN 1 AND 100),
  value       TEXT NOT NULL CHECK (json_valid(value)),
  updated_at  TEXT NOT NULL,
  PRIMARY KEY (scope_id, key)
) STRICT, WITHOUT ROWID;

CREATE TABLE workspaces (
  id               TEXT PRIMARY KEY NOT NULL,
  name             TEXT NOT NULL CHECK (length(trim(name)) > 0),
  owner_name       TEXT NOT NULL DEFAULT '',          -- negocio o persona (aparece en informes)
  template_id      TEXT,                              -- 'negocio', 'despacho'... solo informativo
  currency_code    TEXT NOT NULL DEFAULT 'DOP' CHECK (length(currency_code) = 3),
  currency_symbol  TEXT,                              -- NULL: el que da Intl para el locale
  minor_digits     INTEGER NOT NULL DEFAULT 2 CHECK (minor_digits IN (0, 2, 3)),
  logo_data_url    TEXT CHECK (logo_data_url IS NULL OR logo_data_url LIKE 'data:image/%'),
  color            TEXT,
  sort_order       INTEGER NOT NULL DEFAULT 0,
  is_demo          INTEGER NOT NULL DEFAULT 0 CHECK (is_demo IN (0, 1)),
  archived_at      TEXT,
  created_at       TEXT NOT NULL,
  updated_at       TEXT NOT NULL
) STRICT;
CREATE INDEX workspaces_order ON workspaces (archived_at, sort_order);

CREATE TABLE accounts (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  name          TEXT NOT NULL CHECK (length(trim(name)) > 0),
  type          TEXT NOT NULL DEFAULT 'cash'
                CHECK (type IN ('cash', 'bank', 'card', 'savings', 'wallet', 'other')),
  color         TEXT,
  icon          TEXT,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  next_seq      INTEGER NOT NULL DEFAULT 1 CHECK (next_seq >= 1),
  archived_at   TEXT,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL
) STRICT;
CREATE INDEX accounts_ws_order ON accounts (workspace_id, sort_order);
CREATE UNIQUE INDEX accounts_ws_name_active
  ON accounts (workspace_id, name COLLATE NOCASE) WHERE archived_at IS NULL;

CREATE TABLE batches (
  id                         TEXT PRIMARY KEY NOT NULL,
  workspace_id               TEXT NOT NULL REFERENCES workspaces (id),
  account_id                 TEXT REFERENCES accounts (id),   -- NULL en lotes multi-cuenta (demo, plantilla)
  source                     TEXT NOT NULL CHECK (source IN ('capture', 'import', 'template', 'demo')),
  label                      TEXT NOT NULL DEFAULT '',
  control_total_minor        INTEGER CHECK (control_total_minor IS NULL OR control_total_minor >= 0),
  control_mismatch_accepted  INTEGER NOT NULL DEFAULT 0 CHECK (control_mismatch_accepted IN (0, 1)),
  meta                       TEXT CHECK (meta IS NULL OR json_valid(meta)),  -- import: archivo, mapeo
  created_at                 TEXT NOT NULL
) STRICT;
CREATE INDEX batches_ws ON batches (workspace_id, created_at);

CREATE TABLE fields (
  id              TEXT PRIMARY KEY NOT NULL,
  workspace_id    TEXT NOT NULL REFERENCES workspaces (id),
  key             TEXT NOT NULL CHECK (key GLOB '[a-z]*' AND key NOT GLOB '*[^a-z0-9_]*'),
  label           TEXT NOT NULL CHECK (length(trim(label)) > 0),
  type            TEXT NOT NULL CHECK (type IN ('text', 'number', 'date', 'list', 'bool')),
  role            TEXT CHECK (role IS NULL OR role IN
                    ('category', 'contact', 'fund', 'cost_center', 'payment_method', 'reference', 'reconciled')),
  applies_to      TEXT NOT NULL DEFAULT 'both' CHECK (applies_to IN ('both', 'in', 'out')),
  sort_order      INTEGER NOT NULL DEFAULT 0,
  show_in_list    INTEGER NOT NULL DEFAULT 0 CHECK (show_in_list IN (0, 1)),
  deactivated_at  TEXT,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  UNIQUE (workspace_id, key)
) STRICT;
CREATE INDEX fields_ws_order ON fields (workspace_id, sort_order);

CREATE TABLE field_options (
  id              TEXT PRIMARY KEY NOT NULL,
  field_id        TEXT NOT NULL REFERENCES fields (id),
  key             TEXT,                                  -- clave estable de plantilla (opcional)
  label           TEXT NOT NULL CHECK (length(trim(label)) > 0),
  color           TEXT,
  applies_to      TEXT NOT NULL DEFAULT 'both' CHECK (applies_to IN ('both', 'in', 'out')),
  sort_order      INTEGER NOT NULL DEFAULT 0,
  deactivated_at  TEXT,
  merged_into_id  TEXT REFERENCES field_options (id),
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  CHECK (merged_into_id IS NULL OR deactivated_at IS NOT NULL),
  CHECK (merged_into_id IS NULL OR merged_into_id <> id)
) STRICT;
CREATE INDEX field_options_field ON field_options (field_id, sort_order);
CREATE UNIQUE INDEX field_options_label_active
  ON field_options (field_id, label COLLATE NOCASE) WHERE deactivated_at IS NULL;

CREATE TABLE transactions (
  id                 TEXT PRIMARY KEY NOT NULL,
  workspace_id       TEXT NOT NULL REFERENCES workspaces (id),
  account_id         TEXT NOT NULL REFERENCES accounts (id),
  seq                INTEGER NOT NULL CHECK (seq >= 1),
  kind               TEXT NOT NULL CHECK (kind IN ('income', 'expense', 'transfer', 'opening')),
  direction          TEXT NOT NULL CHECK (direction IN ('in', 'out')),
  amount_minor       INTEGER NOT NULL CHECK (amount_minor BETWEEN 0 AND 9007199254740991),
  date               TEXT NOT NULL CHECK (date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  description        TEXT NOT NULL CHECK (length(trim(description)) > 0),
  notes              TEXT NOT NULL DEFAULT '',
  search_text        TEXT NOT NULL DEFAULT '',
  status             TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'voided')),
  void_reason        TEXT,
  voided_at          TEXT,
  voided_with_batch  INTEGER NOT NULL DEFAULT 0 CHECK (voided_with_batch IN (0, 1)),
  batch_id           TEXT REFERENCES batches (id),
  transfer_group_id  TEXT,
  recorded_at        TEXT NOT NULL,
  updated_at         TEXT NOT NULL,
  UNIQUE (account_id, seq),
  CHECK ((kind = 'income'  AND direction = 'in')
      OR (kind = 'expense' AND direction = 'out')
      OR kind IN ('transfer', 'opening')),
  CHECK ((kind = 'transfer') = (transfer_group_id IS NOT NULL)),
  CHECK ((status = 'voided') = (voided_at IS NOT NULL)),
  CHECK (status = 'voided' OR (void_reason IS NULL AND voided_with_batch = 0))
) STRICT;
-- Un único saldo inicial por cuenta, en toda su vida (se edita, se anula y se restaura; no se duplica).
CREATE UNIQUE INDEX tx_one_opening_per_account ON transactions (account_id) WHERE kind = 'opening';
-- Una transferencia tiene exactamente un lado 'out' y uno 'in'.
CREATE UNIQUE INDEX tx_transfer_sides ON transactions (transfer_group_id, direction)
  WHERE transfer_group_id IS NOT NULL;
CREATE INDEX tx_ws_date      ON transactions (workspace_id, date, account_id, seq);
CREATE INDEX tx_account_date ON transactions (account_id, date, seq);
CREATE INDEX tx_ws_status    ON transactions (workspace_id, status, kind, date);
CREATE INDEX tx_batch        ON transactions (batch_id) WHERE batch_id IS NOT NULL;
CREATE INDEX tx_ws_desc      ON transactions (workspace_id, description COLLATE NOCASE);

CREATE TABLE transaction_field_values (
  transaction_id   TEXT NOT NULL REFERENCES transactions (id),
  field_id         TEXT NOT NULL REFERENCES fields (id),
  value_text       TEXT,
  value_number     REAL,
  value_date       TEXT CHECK (value_date IS NULL OR value_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  value_option_id  TEXT REFERENCES field_options (id),
  value_bool       INTEGER CHECK (value_bool IS NULL OR value_bool IN (0, 1)),
  PRIMARY KEY (transaction_id, field_id),
  CHECK ((value_text IS NOT NULL) + (value_number IS NOT NULL) + (value_date IS NOT NULL)
       + (value_option_id IS NOT NULL) + (value_bool IS NOT NULL) = 1)
) STRICT, WITHOUT ROWID;
CREATE INDEX tfv_field_option ON transaction_field_values (field_id, value_option_id);
CREATE INDEX tfv_option ON transaction_field_values (value_option_id) WHERE value_option_id IS NOT NULL;

-- Filtros, resúmenes e informes guardados como recetas (JSON versionado, ver ViewRecipe).
CREATE TABLE saved_views (
  id              TEXT PRIMARY KEY NOT NULL,
  workspace_id    TEXT NOT NULL REFERENCES workspaces (id),
  kind            TEXT NOT NULL CHECK (kind IN ('filter', 'summary', 'report')),
  name            TEXT NOT NULL CHECK (length(trim(name)) > 0),
  recipe          TEXT NOT NULL CHECK (json_valid(recipe)),
  recipe_version  INTEGER NOT NULL DEFAULT 1,
  pinned          INTEGER NOT NULL DEFAULT 0 CHECK (pinned IN (0, 1)),
  sort_order      INTEGER NOT NULL DEFAULT 0,
  source          TEXT NOT NULL DEFAULT 'user' CHECK (source IN ('user', 'template')),
  deleted_at      TEXT,                                -- "borrar" una vista = ocultarla (queda en historial)
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL
) STRICT;
CREATE INDEX saved_views_ws_kind ON saved_views (workspace_id, kind, sort_order) WHERE deleted_at IS NULL;

-- Historial solo-añadir. Una fila = una acción del usuario; sus líneas en audit_log_changes.
CREATE TABLE audit_log (
  id            TEXT PRIMARY KEY NOT NULL,           -- uuidv7: ordena por tiempo
  workspace_id  TEXT REFERENCES workspaces (id),     -- NULL = acción de instalación (restaurar, ajustes)
  at            TEXT NOT NULL,
  action        TEXT NOT NULL CHECK (action IN (
                  'create', 'edit', 'void', 'restore', 'batch_create', 'batch_void', 'batch_restore',
                  'import', 'merge', 'config', 'archive', 'unarchive', 'template_apply',
                  'demo_seed', 'backup_restore', 'workspace_import')),
  entity_type   TEXT NOT NULL CHECK (entity_type IN (
                  'workspace', 'account', 'transaction', 'transfer', 'batch', 'field', 'option',
                  'view', 'settings', 'installation')),
  entity_id     TEXT,
  account_id    TEXT,                                -- para filtrar por cuenta (P-12); sin FK a propósito
  batch_id      TEXT,
  message       TEXT NOT NULL,                       -- clave i18n: 'audit.tx.edit', 'audit.option.merge'...
  params        TEXT CHECK (params IS NULL OR json_valid(params)),  -- parámetros del mensaje
  meta          TEXT CHECK (meta IS NULL OR json_valid(meta))       -- p. ej. ids afectados por una fusión
) STRICT;
CREATE INDEX audit_ws_at    ON audit_log (workspace_id, at);
CREATE INDEX audit_entity   ON audit_log (entity_type, entity_id, at);
CREATE INDEX audit_account  ON audit_log (account_id, at) WHERE account_id IS NOT NULL;
CREATE INDEX audit_action   ON audit_log (workspace_id, action, at);

CREATE TABLE audit_log_changes (
  action_id  TEXT NOT NULL REFERENCES audit_log (id),
  ord        INTEGER NOT NULL,
  entity_id  TEXT,                 -- lado concreto en transferencias, opción en fusiones...
  path       TEXT NOT NULL,        -- 'amount_minor' | 'date' | 'description' | 'notes' | 'kind' | 'status'
                                   -- | 'field:<fieldId>' | 'label' | '*' (instantánea al crear)
  old_value  TEXT CHECK (old_value IS NULL OR json_valid(old_value)),
  new_value  TEXT CHECK (new_value IS NULL OR json_valid(new_value)),
  PRIMARY KEY (action_id, ord)
) STRICT, WITHOUT ROWID;
CREATE INDEX audit_changes_entity ON audit_log_changes (entity_id) WHERE entity_id IS NOT NULL;

-- ───────────── Triggers de integridad ─────────────
-- Condición de mantenimiento reutilizada (texto literal en cada trigger):
--   NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')

-- Movimiento y cuenta deben ser del mismo espacio (F-02, F-21).
CREATE TRIGGER tx_same_workspace BEFORE INSERT ON transactions
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;

-- seq = el número recién reservado en accounts.next_seq (sin huecos).
CREATE TRIGGER tx_seq_reserved BEFORE INSERT ON transactions
WHEN NEW.seq <> (SELECT next_seq - 1 FROM accounts WHERE id = NEW.account_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'seq_not_reserved'); END;

CREATE TRIGGER accounts_next_seq_monotonic BEFORE UPDATE OF next_seq ON accounts
WHEN NEW.next_seq < OLD.next_seq
BEGIN SELECT RAISE(ABORT, 'seq_decrease'); END;

-- Columnas inmutables del movimiento.
CREATE TRIGGER tx_immutable BEFORE UPDATE ON transactions
WHEN NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id
  OR NEW.account_id IS NOT OLD.account_id OR NEW.seq IS NOT OLD.seq
  OR NEW.recorded_at IS NOT OLD.recorded_at OR NEW.batch_id IS NOT OLD.batch_id
  OR NEW.transfer_group_id IS NOT OLD.transfer_group_id
  OR (NEW.kind IS NOT OLD.kind AND (OLD.kind IN ('transfer', 'opening') OR NEW.kind IN ('transfer', 'opening')))
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

CREATE TRIGGER fields_type_immutable BEFORE UPDATE OF type ON fields
WHEN NEW.type IS NOT OLD.type
BEGIN SELECT RAISE(ABORT, 'field_type_immutable'); END;

CREATE TRIGGER options_only_on_list BEFORE INSERT ON field_options
WHEN (SELECT type FROM fields WHERE id = NEW.field_id) IS NOT 'list'
BEGIN SELECT RAISE(ABORT, 'options_require_list_field'); END;

-- El valor usa la columna de su tipo y, si es opción, pertenece al campo.
CREATE TRIGGER tfv_type_check_ins BEFORE INSERT ON transaction_field_values
WHEN CASE (SELECT type FROM fields WHERE id = NEW.field_id)
       WHEN 'text'   THEN NEW.value_text IS NULL
       WHEN 'number' THEN NEW.value_number IS NULL
       WHEN 'date'   THEN NEW.value_date IS NULL
       WHEN 'bool'   THEN NEW.value_bool IS NULL
       WHEN 'list'   THEN NEW.value_option_id IS NULL
            OR (SELECT field_id FROM field_options WHERE id = NEW.value_option_id) IS NOT NEW.field_id
       ELSE 1 END
BEGIN SELECT RAISE(ABORT, 'field_value_type_mismatch'); END;

CREATE TRIGGER tfv_type_check_upd BEFORE UPDATE ON transaction_field_values
WHEN NEW.field_id IS NOT OLD.field_id OR NEW.transaction_id IS NOT OLD.transaction_id
  OR CASE (SELECT type FROM fields WHERE id = NEW.field_id)
       WHEN 'text'   THEN NEW.value_text IS NULL
       WHEN 'number' THEN NEW.value_number IS NULL
       WHEN 'date'   THEN NEW.value_date IS NULL
       WHEN 'bool'   THEN NEW.value_bool IS NULL
       WHEN 'list'   THEN NEW.value_option_id IS NULL
            OR (SELECT field_id FROM field_options WHERE id = NEW.value_option_id) IS NOT NEW.field_id
       ELSE 1 END
BEGIN SELECT RAISE(ABORT, 'field_value_type_mismatch'); END;

-- Nada se borra fuera del modo mantenimiento.
CREATE TRIGGER no_delete_workspaces BEFORE DELETE ON workspaces
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_accounts BEFORE DELETE ON accounts
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_transactions BEFORE DELETE ON transactions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_batches BEFORE DELETE ON batches
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;

-- Historial: solo crece.
CREATE TRIGGER audit_no_update BEFORE UPDATE ON audit_log
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_no_delete BEFORE DELETE ON audit_log
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_changes_no_update BEFORE UPDATE ON audit_log_changes
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_changes_no_delete BEFORE DELETE ON audit_log_changes
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
`},{version:2,name:`porvenir_y_control`,sql:`-- src/data/migrations/002_porvenir_y_control.sql
-- Fijos, deudas y proyección («Por venir»); cadena del historial, cierres, arqueo, señales y códigos de
-- verificación («Control»). Ver docs/PLAN-0.2.md.
--
-- Corre dentro de la transacción del runner con foreign_keys activo. Por eso audit_log se reconstruye JUNTO
-- con su única tabla hija: se copian las dos, se borra primero la hija y al renombrar la madre SQLite
-- reescribe la referencia de la hija nueva.

-- ───────────── Historial: acciones y entidades abiertas ─────────────
-- 001 enumeraba acciones y entidades en un CHECK: añadir una exigía reconstruir la tabla. Ahora el esquema
-- solo exige la forma de la clave; la lista cerrada vive en src/core/types.ts.

CREATE TABLE audit_log_v2 (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT REFERENCES workspaces (id),
  at            TEXT NOT NULL,
  action        TEXT NOT NULL CHECK (action GLOB '[a-z]*' AND action NOT GLOB '*[^a-z_]*'),
  entity_type   TEXT NOT NULL CHECK (entity_type GLOB '[a-z]*' AND entity_type NOT GLOB '*[^a-z_]*'),
  entity_id     TEXT,
  account_id    TEXT,
  batch_id      TEXT,
  message       TEXT NOT NULL,
  params        TEXT CHECK (params IS NULL OR json_valid(params)),
  meta          TEXT CHECK (meta IS NULL OR json_valid(meta))
) STRICT;
INSERT INTO audit_log_v2 (id, workspace_id, at, action, entity_type, entity_id, account_id, batch_id, message, params, meta)
  SELECT id, workspace_id, at, action, entity_type, entity_id, account_id, batch_id, message, params, meta
  FROM audit_log ORDER BY id;

CREATE TABLE audit_log_changes_v2 (
  action_id  TEXT NOT NULL REFERENCES audit_log_v2 (id),
  ord        INTEGER NOT NULL,
  entity_id  TEXT,
  path       TEXT NOT NULL,
  old_value  TEXT CHECK (old_value IS NULL OR json_valid(old_value)),
  new_value  TEXT CHECK (new_value IS NULL OR json_valid(new_value)),
  PRIMARY KEY (action_id, ord)
) STRICT, WITHOUT ROWID;
INSERT INTO audit_log_changes_v2 (action_id, ord, entity_id, path, old_value, new_value)
  SELECT action_id, ord, entity_id, path, old_value, new_value FROM audit_log_changes ORDER BY action_id, ord;

DROP TABLE audit_log_changes;
DROP TABLE audit_log;
ALTER TABLE audit_log_v2 RENAME TO audit_log;
ALTER TABLE audit_log_changes_v2 RENAME TO audit_log_changes;

CREATE INDEX audit_ws_at    ON audit_log (workspace_id, at);
CREATE INDEX audit_entity   ON audit_log (entity_type, entity_id, at);
CREATE INDEX audit_account  ON audit_log (account_id, at) WHERE account_id IS NOT NULL;
CREATE INDEX audit_action   ON audit_log (workspace_id, action, at);
CREATE INDEX audit_changes_entity ON audit_log_changes (entity_id) WHERE entity_id IS NOT NULL;

CREATE TRIGGER audit_no_update BEFORE UPDATE ON audit_log
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_no_delete BEFORE DELETE ON audit_log
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_changes_no_update BEFORE UPDATE ON audit_log_changes
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_changes_no_delete BEFORE DELETE ON audit_log_changes
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;

-- ───────────── Deudas ─────────────
-- Una deuda es una libreta con alguien. Su saldo NO se guarda: cargos − abonos de debt_entries.

CREATE TABLE debts (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  side          TEXT NOT NULL CHECK (side IN ('owe', 'owed')),            -- debo | me deben
  name          TEXT NOT NULL CHECK (length(trim(name)) > 0),             -- con quién o qué
  notes         TEXT NOT NULL DEFAULT '',
  due_date      TEXT CHECK (due_date IS NULL OR due_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  settled_at    TEXT,                                                     -- cerrada (saldada o perdonada)
  settled_as    TEXT CHECK (settled_as IS NULL OR settled_as IN ('paid', 'forgiven')),
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  CHECK ((settled_at IS NULL) = (settled_as IS NULL))
) STRICT;
CREATE INDEX debts_ws ON debts (workspace_id, side, settled_at);

-- Una línea de la libreta. Sin movimiento (fiado: no se movió dinero) lleva su monto. Con movimiento, el
-- monto es el del movimiento salvo que se indique qué parte va a la deuda (el resto son intereses).
CREATE TABLE debt_entries (
  id              TEXT PRIMARY KEY NOT NULL,
  debt_id         TEXT NOT NULL REFERENCES debts (id),
  kind            TEXT NOT NULL CHECK (kind IN ('charge', 'payment')),    -- sube la deuda | la baja
  amount_minor    INTEGER CHECK (amount_minor IS NULL OR amount_minor BETWEEN 1 AND 9007199254740991),
  date            TEXT NOT NULL CHECK (date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  note            TEXT NOT NULL DEFAULT '',
  transaction_id  TEXT REFERENCES transactions (id),
  voided_at       TEXT,
  created_at      TEXT NOT NULL,
  CHECK (amount_minor IS NOT NULL OR transaction_id IS NOT NULL)
) STRICT;
CREATE INDEX debt_entries_debt ON debt_entries (debt_id, date);
-- Un movimiento abona o carga como mucho una deuda.
CREATE UNIQUE INDEX debt_entries_tx ON debt_entries (transaction_id)
  WHERE transaction_id IS NOT NULL AND voided_at IS NULL;

-- ───────────── Fijos ─────────────

CREATE TABLE schedules (
  id                  TEXT PRIMARY KEY NOT NULL,
  workspace_id        TEXT NOT NULL REFERENCES workspaces (id),
  kind                TEXT NOT NULL CHECK (kind IN ('income', 'expense', 'transfer')),
  account_id          TEXT NOT NULL REFERENCES accounts (id),             -- en transferencias, la de origen
  to_account_id       TEXT REFERENCES accounts (id),
  amount_minor        INTEGER NOT NULL CHECK (amount_minor BETWEEN 1 AND 9007199254740991),
  amount_is_estimate  INTEGER NOT NULL DEFAULT 0 CHECK (amount_is_estimate IN (0, 1)),
  description         TEXT NOT NULL CHECK (length(trim(description)) > 0),
  notes               TEXT NOT NULL DEFAULT '',
  debt_id             TEXT REFERENCES debts (id),                         -- cada registro abona esta deuda
  freq                TEXT NOT NULL CHECK (freq IN ('day', 'week', 'month', 'year')),
  every               INTEGER NOT NULL DEFAULT 1 CHECK (every BETWEEN 1 AND 366),
  -- week: días ISO 1..7; month: 1..31 (31 = último día); day y year: NULL (manda start_date).
  days                TEXT CHECK (days IS NULL OR (json_valid(days) AND json_type(days) = 'array')),
  weekend             TEXT NOT NULL DEFAULT 'keep' CHECK (weekend IN ('keep', 'before', 'after')),
  start_date          TEXT NOT NULL CHECK (start_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  end_date            TEXT CHECK (end_date IS NULL OR end_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  max_times           INTEGER CHECK (max_times IS NULL OR max_times BETWEEN 1 AND 1000),
  mode                TEXT NOT NULL DEFAULT 'confirm' CHECK (mode IN ('auto', 'confirm')),
  paused_at           TEXT,
  ended_at            TEXT,
  created_at          TEXT NOT NULL,
  updated_at          TEXT NOT NULL,
  CHECK ((kind = 'transfer') = (to_account_id IS NOT NULL)),
  CHECK (to_account_id IS NULL OR to_account_id <> account_id),
  CHECK (amount_is_estimate = 0 OR mode = 'confirm'),
  CHECK (end_date IS NULL OR end_date >= start_date),
  CHECK (debt_id IS NULL OR kind <> 'transfer')
) STRICT;
CREATE INDEX schedules_ws ON schedules (workspace_id, ended_at);
CREATE INDEX schedules_debt ON schedules (debt_id) WHERE debt_id IS NOT NULL;

CREATE TABLE schedule_field_values (
  schedule_id      TEXT NOT NULL REFERENCES schedules (id),
  field_id         TEXT NOT NULL REFERENCES fields (id),
  value_text       TEXT,
  value_number     REAL,
  value_date       TEXT CHECK (value_date IS NULL OR value_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  value_option_id  TEXT REFERENCES field_options (id),
  value_bool       INTEGER CHECK (value_bool IS NULL OR value_bool IN (0, 1)),
  PRIMARY KEY (schedule_id, field_id),
  CHECK ((value_text IS NOT NULL) + (value_number IS NOT NULL) + (value_date IS NOT NULL)
       + (value_option_id IS NOT NULL) + (value_bool IS NOT NULL) = 1)
) STRICT, WITHOUT ROWID;
CREATE INDEX sfv_field ON schedule_field_values (field_id);
CREATE INDEX sfv_option ON schedule_field_values (value_option_id) WHERE value_option_id IS NOT NULL;

-- Qué pasó con cada fecha de un fijo. La clave primaria ES la garantía de no duplicar: dos arranques, dos
-- pestañas o un corte a mitad chocan aquí. due_date es la fecha de la regla, antes del ajuste de fin de semana.
CREATE TABLE schedule_occurrences (
  schedule_id     TEXT NOT NULL REFERENCES schedules (id),
  due_date        TEXT NOT NULL CHECK (due_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  status          TEXT NOT NULL CHECK (status IN ('posted', 'skipped', 'pending')),
  transaction_id  TEXT REFERENCES transactions (id),                      -- en transferencias, el lado de salida
  resolved_at     TEXT NOT NULL,
  PRIMARY KEY (schedule_id, due_date),
  CHECK ((status = 'posted') = (transaction_id IS NOT NULL))
) STRICT, WITHOUT ROWID;
CREATE UNIQUE INDEX schedule_occurrences_tx ON schedule_occurrences (transaction_id) WHERE transaction_id IS NOT NULL;

-- ───────────── Cadena del historial y sellos ─────────────
-- Una fila por acción de audit_log. scope = workspace_id, o '' para acciones de instalación.
-- hash = SHA-256 de (versión, scope, pos, prev_hash, acción completa con sus cambios, sellos de la acción).

CREATE TABLE audit_chain (
  action_id  TEXT PRIMARY KEY NOT NULL REFERENCES audit_log (id),
  scope      TEXT NOT NULL,
  pos        INTEGER NOT NULL CHECK (pos >= 1),
  prev_hash  TEXT NOT NULL,                                               -- '' en la primera
  hash       TEXT NOT NULL CHECK (length(hash) = 64),
  UNIQUE (scope, pos)
) STRICT, WITHOUT ROWID;

-- Contenido de cada movimiento tal como lo dejó cada acción que lo tocó. El último sello de un movimiento
-- tiene que coincidir con lo que hay hoy en transactions + transaction_field_values.
CREATE TABLE audit_seals (
  transaction_id  TEXT NOT NULL REFERENCES transactions (id),
  action_id       TEXT NOT NULL REFERENCES audit_log (id),
  hash            TEXT NOT NULL CHECK (length(hash) = 32),                -- 128 bits en hex
  PRIMARY KEY (transaction_id, action_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX audit_seals_action ON audit_seals (action_id);

-- Movimientos tocados en la transacción en curso: la llenan los triggers y la vacía la unidad de trabajo al
-- sellar. Tras cada COMMIT está vacía. No viaja en los respaldos. \`before\` es cómo estaba el movimiento antes
-- del primer cambio (NULL si es nuevo): si no coincide con su último sello, alguien lo cambió por fuera de la
-- app, y editarlo después no lo blanquea.
CREATE TABLE sys_unsealed (
  transaction_id  TEXT PRIMARY KEY NOT NULL,
  before          TEXT CHECK (before IS NULL OR json_valid(before))
) STRICT, WITHOUT ROWID;

-- Lo que entra en el sello de un movimiento (core/integrity/seal.ts). quote() escribe un REAL sin perder cifras;
-- como número de JSON se redondearía a 15.
CREATE VIEW sys_movement_image AS
SELECT t.id AS transaction_id, json_object(
  't', json_object('id', t.id, 'workspace_id', t.workspace_id, 'account_id', t.account_id, 'seq', t.seq, 'kind', t.kind,
    'direction', t.direction, 'amount_minor', t.amount_minor, 'date', t.date, 'description', t.description,
    'notes', t.notes, 'status', t.status, 'void_reason', t.void_reason, 'voided_at', t.voided_at,
    'voided_with_batch', t.voided_with_batch, 'batch_id', t.batch_id, 'transfer_group_id', t.transfer_group_id,
    'recorded_at', t.recorded_at),
  'v', json((SELECT json_group_array(json_object('field_id', v.field_id, 'value_text', v.value_text,
      'value_number', CASE WHEN v.value_number IS NOT NULL THEN quote(v.value_number) END, 'value_date', v.value_date,
      'value_option_id', v.value_option_id, 'value_bool', v.value_bool))
    FROM transaction_field_values v WHERE v.transaction_id = t.id))
) AS image FROM transactions t;

-- ───────────── Cierres, arqueo, señales y códigos ─────────────

CREATE TABLE period_closings (
  id             TEXT PRIMARY KEY NOT NULL,
  workspace_id   TEXT NOT NULL REFERENCES workspaces (id),
  through_date   TEXT NOT NULL CHECK (through_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  note           TEXT NOT NULL DEFAULT '',
  snapshot       TEXT NOT NULL CHECK (json_valid(snapshot)),              -- saldos por cuenta y totales al cerrar
  closed_at      TEXT NOT NULL,
  reopened_at    TEXT,
  reopen_reason  TEXT,
  CHECK ((reopened_at IS NULL) = (reopen_reason IS NULL)),
  CHECK (reopen_reason IS NULL OR length(trim(reopen_reason)) > 0)
) STRICT;
CREATE INDEX period_closings_active ON period_closings (workspace_id, through_date) WHERE reopened_at IS NULL;

CREATE TABLE cash_counts (
  id                         TEXT PRIMARY KEY NOT NULL,
  workspace_id               TEXT NOT NULL REFERENCES workspaces (id),
  account_id                 TEXT NOT NULL REFERENCES accounts (id),
  date                       TEXT NOT NULL CHECK (date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  expected_minor             INTEGER NOT NULL,                            -- saldo de la cuenta en ese momento
  counted_minor              INTEGER NOT NULL CHECK (counted_minor BETWEEN 0 AND 9007199254740991),
  breakdown                  TEXT CHECK (breakdown IS NULL OR json_valid(breakdown)),  -- [[denominación, cantidad]…]
  note                       TEXT NOT NULL DEFAULT '',
  adjustment_transaction_id  TEXT REFERENCES transactions (id),
  created_at                 TEXT NOT NULL
) STRICT;
CREATE INDEX cash_counts_account ON cash_counts (account_id, created_at);

-- Las señales se calculan; aquí solo queda qué revisó la persona.
CREATE TABLE signal_reviews (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  signal_key    TEXT NOT NULL,                                            -- regla + sujeto + valores que la dispararon
  note          TEXT NOT NULL DEFAULT '',
  reviewed_at   TEXT NOT NULL,
  UNIQUE (workspace_id, signal_key)
) STRICT;

-- Códigos impresos en informes y cierres: anclas fuera del equipo.
CREATE TABLE verification_codes (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  code          TEXT NOT NULL CHECK (length(code) = 12),                  -- base32 de Crockford, sin guiones
  kind          TEXT NOT NULL CHECK (kind IN ('report', 'closing')),
  subject_id    TEXT,                                                     -- cierre al que pertenece
  title         TEXT NOT NULL,
  content       TEXT NOT NULL CHECK (json_valid(content)),                -- receta, periodo y totales impresos
  chain_pos     INTEGER NOT NULL,
  chain_hash    TEXT NOT NULL,
  created_at    TEXT NOT NULL,
  UNIQUE (workspace_id, code)
) STRICT;

-- ───────────── Triggers ─────────────

-- Todo lo enlazado es del mismo espacio.
CREATE TRIGGER schedules_same_workspace_ins BEFORE INSERT ON schedules
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
  OR (NEW.to_account_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.to_account_id))
  OR (NEW.debt_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT workspace_id FROM debts WHERE id = NEW.debt_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER schedules_same_workspace_upd BEFORE UPDATE ON schedules
WHEN NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id
  OR NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
  OR (NEW.to_account_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.to_account_id))
  OR (NEW.debt_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT workspace_id FROM debts WHERE id = NEW.debt_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER debt_entries_same_workspace BEFORE INSERT ON debt_entries
WHEN NEW.transaction_id IS NOT NULL
 AND (SELECT workspace_id FROM debts WHERE id = NEW.debt_id) IS NOT (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER occurrences_same_workspace BEFORE INSERT ON schedule_occurrences
WHEN NEW.transaction_id IS NOT NULL
 AND (SELECT workspace_id FROM schedules WHERE id = NEW.schedule_id) IS NOT (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER cash_counts_same_workspace BEFORE INSERT ON cash_counts
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;

-- Una fecha ya registrada no vuelve a quedar pendiente ni cambia de movimiento.
CREATE TRIGGER occurrences_posted_final BEFORE UPDATE ON schedule_occurrences
WHEN OLD.status = 'posted' OR NEW.schedule_id IS NOT OLD.schedule_id OR NEW.due_date IS NOT OLD.due_date
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- De una línea de deuda solo cambia si está anulada.
CREATE TRIGGER debt_entries_immutable BEFORE UPDATE ON debt_entries
WHEN NEW.id IS NOT OLD.id OR NEW.debt_id IS NOT OLD.debt_id OR NEW.kind IS NOT OLD.kind
  OR NEW.amount_minor IS NOT OLD.amount_minor OR NEW.date IS NOT OLD.date OR NEW.note IS NOT OLD.note
  OR NEW.transaction_id IS NOT OLD.transaction_id OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- El valor usa la columna de su tipo y, si es opción, pertenece al campo (igual que en transaction_field_values).
CREATE TRIGGER sfv_type_check_ins BEFORE INSERT ON schedule_field_values
WHEN CASE (SELECT type FROM fields WHERE id = NEW.field_id)
       WHEN 'text'   THEN NEW.value_text IS NULL
       WHEN 'number' THEN NEW.value_number IS NULL
       WHEN 'date'   THEN NEW.value_date IS NULL
       WHEN 'bool'   THEN NEW.value_bool IS NULL
       WHEN 'list'   THEN NEW.value_option_id IS NULL
            OR (SELECT field_id FROM field_options WHERE id = NEW.value_option_id) IS NOT NEW.field_id
       ELSE 1 END
BEGIN SELECT RAISE(ABORT, 'field_value_type_mismatch'); END;
CREATE TRIGGER sfv_type_check_upd BEFORE UPDATE ON schedule_field_values
WHEN NEW.field_id IS NOT OLD.field_id OR NEW.schedule_id IS NOT OLD.schedule_id
  OR CASE (SELECT type FROM fields WHERE id = NEW.field_id)
       WHEN 'text'   THEN NEW.value_text IS NULL
       WHEN 'number' THEN NEW.value_number IS NULL
       WHEN 'date'   THEN NEW.value_date IS NULL
       WHEN 'bool'   THEN NEW.value_bool IS NULL
       WHEN 'list'   THEN NEW.value_option_id IS NULL
            OR (SELECT field_id FROM field_options WHERE id = NEW.value_option_id) IS NOT NEW.field_id
       ELSE 1 END
BEGIN SELECT RAISE(ABORT, 'field_value_type_mismatch'); END;

-- Periodo cerrado: hasta through_date no entra, cambia ni se anula nada. La capa de servicios lo comprueba
-- antes para dar un error claro; esto es la red por debajo de cualquier código que se la salte.
CREATE TRIGGER closed_tx_insert BEFORE INSERT ON transactions
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_tx_update BEFORE UPDATE ON transactions
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND c.through_date >= min(OLD.date, NEW.date))
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_tfv_insert BEFORE INSERT ON transaction_field_values
WHEN EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = NEW.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_tfv_update BEFORE UPDATE ON transaction_field_values
WHEN EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_tfv_delete BEFORE DELETE ON transaction_field_values
WHEN EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_debt_entry_insert BEFORE INSERT ON debt_entries
WHEN EXISTS (SELECT 1 FROM debts d JOIN period_closings c ON c.workspace_id = d.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.date WHERE d.id = NEW.debt_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_debt_entry_update BEFORE UPDATE ON debt_entries
WHEN EXISTS (SELECT 1 FROM debts d JOIN period_closings c ON c.workspace_id = d.workspace_id AND c.reopened_at IS NULL AND c.through_date >= OLD.date WHERE d.id = OLD.debt_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;

-- Un cierre solo cambia una vez: al reabrirse.
CREATE TRIGGER period_closings_immutable BEFORE UPDATE ON period_closings
WHEN OLD.reopened_at IS NOT NULL OR NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id
  OR NEW.through_date IS NOT OLD.through_date OR NEW.note IS NOT OLD.note
  OR NEW.snapshot IS NOT OLD.snapshot OR NEW.closed_at IS NOT OLD.closed_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Movimientos por sellar, con su estado anterior: por eso los cambios se miran BEFORE. Sin INSERT OR IGNORE:
-- dentro de un trigger manda la política de conflicto de la sentencia que lo disparó, y un upsert la convierte
-- en ABORT.
CREATE TRIGGER unsealed_tx_insert AFTER INSERT ON transactions
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = NEW.id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) VALUES (NEW.id, NULL); END;
CREATE TRIGGER unsealed_tx_update BEFORE UPDATE ON transactions
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = OLD.id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = OLD.id; END;
CREATE TRIGGER unsealed_tfv_insert BEFORE INSERT ON transaction_field_values
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = NEW.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = NEW.transaction_id; END;
CREATE TRIGGER unsealed_tfv_update BEFORE UPDATE ON transaction_field_values
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = OLD.transaction_id; END;
CREATE TRIGGER unsealed_tfv_delete BEFORE DELETE ON transaction_field_values
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = OLD.transaction_id; END;

-- Solo crece: cadena, sellos, arqueos y códigos.
CREATE TRIGGER audit_chain_no_update BEFORE UPDATE ON audit_chain
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_seals_no_update BEFORE UPDATE ON audit_seals
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER cash_counts_no_update BEFORE UPDATE ON cash_counts
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER verification_codes_no_update BEFORE UPDATE ON verification_codes
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_chain_no_delete BEFORE DELETE ON audit_chain
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;
CREATE TRIGGER audit_seals_no_delete BEFORE DELETE ON audit_seals
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'audit_append_only'); END;

-- Nada se borra fuera del modo mantenimiento.
CREATE TRIGGER no_delete_debts BEFORE DELETE ON debts
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_debt_entries BEFORE DELETE ON debt_entries
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_schedules BEFORE DELETE ON schedules
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_schedule_occurrences BEFORE DELETE ON schedule_occurrences
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_period_closings BEFORE DELETE ON period_closings
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_cash_counts BEFORE DELETE ON cash_counts
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_verification_codes BEFORE DELETE ON verification_codes
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
`},{version:3,name:`perf_indexes`,sql:`-- Índices de rendimiento (docs/RENDIMIENTO.md). No cambia tablas ni datos: solo por dónde se leen.

-- Saldos, panel y totales de todo el espacio: la suma por cuenta y día sale del índice, sin abrir cada fila.
CREATE INDEX tx_ws_book ON transactions (workspace_id, account_id, date, status, kind, direction, amount_minor);

-- El saldo corrido de una cuenta también sale entero del índice.
DROP INDEX tx_account_date;
CREATE INDEX tx_account_date ON transactions (account_id, date, seq, status, direction, amount_minor);

-- El listado por fecha, en su orden exacto: los primeros 50 (o los 8 del panel) sin ordenar antes todo el libro.
DROP INDEX tx_ws_status;
CREATE INDEX tx_ws_status ON transactions (workspace_id, status, date, recorded_at, id);

-- Ninguna consulta busca por descripción exacta (la búsqueda usa search_text) y encarecía cada alta.
DROP INDEX tx_ws_desc;
`},{version:4,name:`contabilidad`,sql:`-- src/data/migrations/004_contabilidad.sql
-- Uso profesional (docs/PLAN-0.2.md §9): contactos, impuestos, facturas, conciliación bancaria, catálogo y
-- asientos, presupuesto, apartados, adjuntos y movimientos divididos.
--
-- Un solo libro. La contabilidad por partida doble NO se guarda: se deriva de los movimientos, las deudas y las
-- facturas. Aquí solo está lo que no se puede deducir (códigos de cuenta y asientos de ajuste).

-- ───────────── Contactos ─────────────
-- Un contacto ES una opción del campo con papel 'contact' (así filtros, informes y fusiones siguen valiendo).
-- Esta tabla le añade la ficha. Sin fila, el contacto existe igual y no tiene datos.

CREATE TABLE contacts (
  option_id           TEXT PRIMARY KEY NOT NULL REFERENCES field_options (id),
  workspace_id        TEXT NOT NULL REFERENCES workspaces (id),
  kind                TEXT NOT NULL DEFAULT 'other' CHECK (kind IN ('customer', 'supplier', 'both', 'other')),
  legal_name          TEXT NOT NULL DEFAULT '',
  tax_id_kind         TEXT CHECK (tax_id_kind IS NULL OR tax_id_kind IN ('rnc', 'cedula', 'passport', 'other')),
  tax_id              TEXT CHECK (tax_id IS NULL OR length(trim(tax_id)) > 0),        -- solo dígitos en rnc y cédula
  phone               TEXT NOT NULL DEFAULT '',
  email               TEXT NOT NULL DEFAULT '',
  address             TEXT NOT NULL DEFAULT '',
  notes               TEXT NOT NULL DEFAULT '',
  credit_days         INTEGER CHECK (credit_days IS NULL OR credit_days BETWEEN 0 AND 3650),
  credit_limit_minor  INTEGER CHECK (credit_limit_minor IS NULL OR credit_limit_minor BETWEEN 0 AND 9007199254740991),
  created_at          TEXT NOT NULL,
  updated_at          TEXT NOT NULL,
  CHECK ((tax_id IS NULL) = (tax_id_kind IS NULL))
) STRICT, WITHOUT ROWID;
CREATE INDEX contacts_ws ON contacts (workspace_id, kind);
CREATE INDEX contacts_tax_id ON contacts (workspace_id, tax_id) WHERE tax_id IS NOT NULL;

ALTER TABLE debts ADD COLUMN contact_option_id TEXT REFERENCES field_options (id);
CREATE INDEX debts_contact ON debts (contact_option_id) WHERE contact_option_id IS NOT NULL;
-- De qué fue un cargo sin movimiento (fiado): con esto el libro sabe si es venta, compra u otra cosa.
ALTER TABLE debt_entries ADD COLUMN category_option_id TEXT REFERENCES field_options (id);
CREATE INDEX debt_entries_category ON debt_entries (category_option_id) WHERE category_option_id IS NOT NULL;

-- ───────────── Impuestos ─────────────

CREATE TABLE taxes (
  id              TEXT PRIMARY KEY NOT NULL,
  workspace_id    TEXT NOT NULL REFERENCES workspaces (id),
  key             TEXT,                                                    -- clave estable del juego fiscal: 'itbis_18'
  name            TEXT NOT NULL CHECK (length(trim(name)) > 0),
  -- vat: va dentro del total. withholding: se descuenta de lo que se cobra o se paga.
  kind            TEXT NOT NULL CHECK (kind IN ('vat', 'withholding')),
  rate_bp         INTEGER NOT NULL CHECK (rate_bp BETWEEN 0 AND 10000),    -- 18 % = 1800
  applies_to      TEXT NOT NULL DEFAULT 'both' CHECK (applies_to IN ('both', 'in', 'out')),
  sort_order      INTEGER NOT NULL DEFAULT 0,
  deactivated_at  TEXT,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL
) STRICT;
CREATE INDEX taxes_ws ON taxes (workspace_id, sort_order);
CREATE UNIQUE INDEX taxes_ws_key ON taxes (workspace_id, key) WHERE key IS NOT NULL;

-- Impuestos de un movimiento. Forman parte de su contenido: se sellan con él y respetan el periodo cerrado.
CREATE TABLE transaction_taxes (
  transaction_id  TEXT NOT NULL REFERENCES transactions (id),
  tax_id          TEXT NOT NULL REFERENCES taxes (id),
  base_minor      INTEGER NOT NULL CHECK (base_minor BETWEEN 0 AND 9007199254740991),
  amount_minor    INTEGER NOT NULL CHECK (amount_minor BETWEEN 0 AND 9007199254740991),
  PRIMARY KEY (transaction_id, tax_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX transaction_taxes_tax ON transaction_taxes (tax_id);

-- ───────────── Facturas y cotizaciones ─────────────

CREATE TABLE invoices (
  id                 TEXT PRIMARY KEY NOT NULL,
  workspace_id       TEXT NOT NULL REFERENCES workspaces (id),
  kind               TEXT NOT NULL CHECK (kind IN ('quote', 'invoice', 'credit_note')),
  number             INTEGER CHECK (number IS NULL OR number >= 1),         -- se asigna al emitir; sin huecos
  status             TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'issued', 'voided')),
  contact_option_id  TEXT REFERENCES field_options (id),
  issue_date         TEXT NOT NULL CHECK (issue_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  due_date           TEXT CHECK (due_date IS NULL OR due_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  fiscal_number      TEXT CHECK (fiscal_number IS NULL OR length(trim(fiscal_number)) > 0),  -- NCF o e-NCF
  category_option_id TEXT REFERENCES field_options (id),
  notes              TEXT NOT NULL DEFAULT '',
  subtotal_minor     INTEGER NOT NULL DEFAULT 0 CHECK (subtotal_minor BETWEEN 0 AND 9007199254740991),
  discount_minor     INTEGER NOT NULL DEFAULT 0 CHECK (discount_minor BETWEEN 0 AND 9007199254740991),
  tax_minor          INTEGER NOT NULL DEFAULT 0 CHECK (tax_minor BETWEEN 0 AND 9007199254740991),
  total_minor        INTEGER NOT NULL DEFAULT 0 CHECK (total_minor BETWEEN 0 AND 9007199254740991),
  quote_id           TEXT REFERENCES invoices (id),                          -- cotización de la que salió
  debt_entry_id      TEXT REFERENCES debt_entries (id),                      -- cargo que dejó en «Me deben»
  issued_at          TEXT,
  voided_at          TEXT,
  void_reason        TEXT,
  created_at         TEXT NOT NULL,
  updated_at         TEXT NOT NULL,
  CHECK (due_date IS NULL OR due_date >= issue_date),
  CHECK ((status = 'draft') = (issued_at IS NULL)),
  CHECK ((status = 'draft') = (number IS NULL)),
  CHECK ((status = 'voided') = (voided_at IS NOT NULL)),
  CHECK (total_minor = subtotal_minor - discount_minor + tax_minor)
) STRICT;
CREATE INDEX invoices_ws ON invoices (workspace_id, kind, status, issue_date);
CREATE INDEX invoices_contact ON invoices (contact_option_id) WHERE contact_option_id IS NOT NULL;
CREATE UNIQUE INDEX invoices_number ON invoices (workspace_id, kind, number) WHERE number IS NOT NULL;
CREATE UNIQUE INDEX invoices_debt_entry ON invoices (debt_entry_id) WHERE debt_entry_id IS NOT NULL;

CREATE TABLE invoice_lines (
  invoice_id        TEXT NOT NULL REFERENCES invoices (id),
  ord               INTEGER NOT NULL CHECK (ord >= 0),
  description       TEXT NOT NULL CHECK (length(trim(description)) > 0),
  quantity_milli    INTEGER NOT NULL DEFAULT 1000 CHECK (quantity_milli BETWEEN 1 AND 1000000000000),  -- 1.5 = 1500
  unit_price_minor  INTEGER NOT NULL CHECK (unit_price_minor BETWEEN 0 AND 9007199254740991),
  discount_minor    INTEGER NOT NULL DEFAULT 0 CHECK (discount_minor BETWEEN 0 AND 9007199254740991),
  tax_id            TEXT REFERENCES taxes (id),
  tax_minor         INTEGER NOT NULL DEFAULT 0 CHECK (tax_minor BETWEEN 0 AND 9007199254740991),
  total_minor       INTEGER NOT NULL CHECK (total_minor BETWEEN 0 AND 9007199254740991),
  PRIMARY KEY (invoice_id, ord),
  CHECK (tax_id IS NOT NULL OR tax_minor = 0)
) STRICT, WITHOUT ROWID;

-- Qué parte de cada abono paga cada factura.
CREATE TABLE invoice_payments (
  invoice_id     TEXT NOT NULL REFERENCES invoices (id),
  debt_entry_id  TEXT NOT NULL REFERENCES debt_entries (id),
  amount_minor   INTEGER NOT NULL CHECK (amount_minor BETWEEN 1 AND 9007199254740991),
  created_at     TEXT NOT NULL,
  PRIMARY KEY (invoice_id, debt_entry_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX invoice_payments_entry ON invoice_payments (debt_entry_id);

-- ───────────── Conciliación ─────────────

CREATE TABLE statements (
  id             TEXT PRIMARY KEY NOT NULL,
  workspace_id   TEXT NOT NULL REFERENCES workspaces (id),
  account_id     TEXT NOT NULL REFERENCES accounts (id),
  source         TEXT NOT NULL CHECK (source IN ('manual', 'file', 'text')),
  file_name      TEXT,
  from_date      TEXT CHECK (from_date IS NULL OR from_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  through_date   TEXT NOT NULL CHECK (through_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  opening_minor  INTEGER,                                                  -- saldo inicial según el banco, si lo dice
  closing_minor  INTEGER NOT NULL,                                         -- saldo final según el banco
  status         TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'done', 'discarded')),
  done_at        TEXT,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL,
  CHECK (from_date IS NULL OR from_date <= through_date),
  CHECK ((status = 'done') = (done_at IS NOT NULL))
) STRICT;
CREATE INDEX statements_account ON statements (account_id, status, through_date);
-- Una conciliación abierta por cuenta: dos a la vez se pisarían los movimientos.
CREATE UNIQUE INDEX statements_one_open ON statements (account_id) WHERE status = 'open';

CREATE TABLE statement_lines (
  id            TEXT PRIMARY KEY NOT NULL,
  statement_id  TEXT NOT NULL REFERENCES statements (id),
  ord           INTEGER NOT NULL,
  date          TEXT NOT NULL CHECK (date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  description   TEXT NOT NULL DEFAULT '',
  reference     TEXT NOT NULL DEFAULT '',
  amount_minor  INTEGER NOT NULL CHECK (amount_minor <> 0 AND amount_minor BETWEEN -9007199254740991 AND 9007199254740991),  -- + entra, − sale
  ignored_at    TEXT,
  UNIQUE (statement_id, ord)
) STRICT;

-- Un movimiento se concilia una sola vez. Varias filas con la misma línea: el banco lo juntó en un solo cargo.
CREATE TABLE statement_items (
  transaction_id  TEXT PRIMARY KEY NOT NULL REFERENCES transactions (id),
  statement_id    TEXT NOT NULL REFERENCES statements (id),
  line_id         TEXT REFERENCES statement_lines (id),                    -- NULL: marcado a mano
  created_at      TEXT NOT NULL
) STRICT, WITHOUT ROWID;
CREATE INDEX statement_items_statement ON statement_items (statement_id);
CREATE INDEX statement_items_line ON statement_items (line_id) WHERE line_id IS NOT NULL;

-- ───────────── Libros: catálogo y asientos de ajuste ─────────────

CREATE TABLE ledger_accounts (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  code          TEXT NOT NULL CHECK (code GLOB '[1-9]*' AND code NOT GLOB '*[^0-9.]*'),
  name          TEXT NOT NULL CHECK (length(trim(name)) > 0),
  class         TEXT NOT NULL CHECK (class IN ('asset', 'liability', 'equity', 'income', 'cost', 'expense')),
  system_key    TEXT,                                                      -- 'receivable', 'payable', 'vat_payable'…
  archived_at   TEXT,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  UNIQUE (workspace_id, code)
) STRICT;
CREATE UNIQUE INDEX ledger_accounts_system ON ledger_accounts (workspace_id, system_key) WHERE system_key IS NOT NULL;

-- A qué cuenta del catálogo va cada cuenta de dinero, categoría (según sea entrada o salida) e impuesto.
CREATE TABLE ledger_links (
  workspace_id       TEXT NOT NULL REFERENCES workspaces (id),
  source             TEXT NOT NULL CHECK (source IN ('account', 'option_in', 'option_out', 'tax_in', 'tax_out')),
  source_id          TEXT NOT NULL,
  ledger_account_id  TEXT NOT NULL REFERENCES ledger_accounts (id),
  PRIMARY KEY (workspace_id, source, source_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX ledger_links_account ON ledger_links (ledger_account_id);

-- Lo que no mueve dinero: depreciación, provisiones, reclasificaciones.
CREATE TABLE journal_entries (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  number        INTEGER NOT NULL CHECK (number >= 1),
  date          TEXT NOT NULL CHECK (date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  memo          TEXT NOT NULL CHECK (length(trim(memo)) > 0),
  total_minor   INTEGER NOT NULL CHECK (total_minor BETWEEN 1 AND 9007199254740991),  -- suma del debe = suma del haber
  voided_at     TEXT,
  void_reason   TEXT,
  created_at    TEXT NOT NULL,
  UNIQUE (workspace_id, number),
  CHECK (voided_at IS NOT NULL OR void_reason IS NULL)
) STRICT;
CREATE INDEX journal_entries_ws ON journal_entries (workspace_id, date);

CREATE TABLE journal_lines (
  entry_id           TEXT NOT NULL REFERENCES journal_entries (id),
  ord                INTEGER NOT NULL CHECK (ord >= 0),
  ledger_account_id  TEXT NOT NULL REFERENCES ledger_accounts (id),
  debit_minor        INTEGER NOT NULL DEFAULT 0 CHECK (debit_minor BETWEEN 0 AND 9007199254740991),
  credit_minor       INTEGER NOT NULL DEFAULT 0 CHECK (credit_minor BETWEEN 0 AND 9007199254740991),
  note               TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (entry_id, ord),
  CHECK ((debit_minor = 0) <> (credit_minor = 0))
) STRICT, WITHOUT ROWID;
CREATE INDEX journal_lines_account ON journal_lines (ledger_account_id);

-- ───────────── Presupuesto y apartados ─────────────

-- Monto mensual de una categoría desde un mes; manda la fila más reciente. 0 = sin presupuesto desde ahí.
CREATE TABLE budget_lines (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  option_id     TEXT NOT NULL REFERENCES field_options (id),
  direction     TEXT NOT NULL CHECK (direction IN ('in', 'out')),
  from_month    TEXT NOT NULL CHECK (from_month GLOB '[12][0-9][0-9][0-9]-[01][0-9]'),
  amount_minor  INTEGER NOT NULL CHECK (amount_minor BETWEEN 0 AND 9007199254740991),
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  UNIQUE (workspace_id, option_id, direction, from_month)
) STRICT;

-- Dinero apartado dentro de una cuenta para algo. No es un movimiento: sigue en la cuenta, pero no está disponible.
CREATE TABLE goals (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  account_id    TEXT NOT NULL REFERENCES accounts (id),
  name          TEXT NOT NULL CHECK (length(trim(name)) > 0),
  color         TEXT,
  target_minor  INTEGER CHECK (target_minor IS NULL OR target_minor BETWEEN 1 AND 9007199254740991),
  target_date   TEXT CHECK (target_date IS NULL OR target_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  sort_order    INTEGER NOT NULL DEFAULT 0,
  closed_at     TEXT,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL
) STRICT;
CREATE INDEX goals_ws ON goals (workspace_id, closed_at, sort_order);
CREATE INDEX goals_account ON goals (account_id);

CREATE TABLE goal_moves (
  id            TEXT PRIMARY KEY NOT NULL,
  goal_id       TEXT NOT NULL REFERENCES goals (id),
  amount_minor  INTEGER NOT NULL CHECK (amount_minor <> 0 AND amount_minor BETWEEN -9007199254740991 AND 9007199254740991),
  date          TEXT NOT NULL CHECK (date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  note          TEXT NOT NULL DEFAULT '',
  created_at    TEXT NOT NULL
) STRICT;
CREATE INDEX goal_moves_goal ON goal_moves (goal_id, date);

-- ───────────── Adjuntos y movimientos divididos ─────────────

-- El contenido va aparte: listar adjuntos no lee las fotos, y la misma foto se guarda una vez.
CREATE TABLE attachment_blobs (
  sha256  TEXT PRIMARY KEY NOT NULL CHECK (length(sha256) = 64),
  bytes   BLOB NOT NULL CHECK (length(bytes) BETWEEN 1 AND 8388608)
) STRICT;
CREATE TABLE attachments (
  id              TEXT PRIMARY KEY NOT NULL,
  workspace_id    TEXT NOT NULL REFERENCES workspaces (id),
  transaction_id  TEXT NOT NULL REFERENCES transactions (id),
  sha256          TEXT NOT NULL REFERENCES attachment_blobs (sha256),
  name            TEXT NOT NULL CHECK (length(trim(name)) > 0),
  mime            TEXT NOT NULL CHECK (mime IN ('image/webp', 'image/jpeg', 'image/png', 'application/pdf')),
  size            INTEGER NOT NULL CHECK (size BETWEEN 1 AND 8388608),
  width           INTEGER,
  height          INTEGER,
  removed_at      TEXT,                                                    -- quitado: se oculta, no se borra
  created_at      TEXT NOT NULL
) STRICT;
CREATE INDEX attachments_tx ON attachments (transaction_id) WHERE removed_at IS NULL;
CREATE INDEX attachments_blob ON attachments (sha256);

-- Una compra con varias categorías son varios movimientos de la misma cuenta y fecha con el mismo grupo.
CREATE TABLE transaction_groups (
  transaction_id  TEXT PRIMARY KEY NOT NULL REFERENCES transactions (id),
  group_id        TEXT NOT NULL,
  created_at      TEXT NOT NULL
) STRICT, WITHOUT ROWID;
CREATE INDEX transaction_groups_group ON transaction_groups (group_id);

-- ───────────── Triggers ─────────────

-- Todo lo enlazado es del mismo espacio.
CREATE TRIGGER contacts_same_workspace_ins BEFORE INSERT ON contacts
WHEN NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id)
  OR (SELECT f.role FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id) IS NOT 'contact'
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER contacts_same_workspace_upd BEFORE UPDATE ON contacts
WHEN NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id)
  OR (SELECT f.role FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id) IS NOT 'contact'
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER debts_same_workspace_ins BEFORE INSERT ON debts
WHEN (NEW.contact_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.contact_option_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER debts_same_workspace_upd BEFORE UPDATE ON debts
WHEN (NEW.contact_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.contact_option_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER invoices_same_workspace_ins BEFORE INSERT ON invoices
WHEN (NEW.contact_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.contact_option_id))
  OR (NEW.category_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.category_option_id))
  OR (NEW.quote_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT workspace_id FROM invoices WHERE id = NEW.quote_id))
  OR (NEW.debt_entry_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT d.workspace_id FROM debt_entries e JOIN debts d ON d.id = e.debt_id WHERE e.id = NEW.debt_entry_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER invoices_same_workspace_upd BEFORE UPDATE ON invoices
WHEN (NEW.contact_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.contact_option_id))
  OR (NEW.category_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.category_option_id))
  OR (NEW.quote_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT workspace_id FROM invoices WHERE id = NEW.quote_id))
  OR (NEW.debt_entry_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT d.workspace_id FROM debt_entries e JOIN debts d ON d.id = e.debt_id WHERE e.id = NEW.debt_entry_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER statements_same_workspace_ins BEFORE INSERT ON statements
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER statements_same_workspace_upd BEFORE UPDATE ON statements
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER ledger_links_same_workspace_ins BEFORE INSERT ON ledger_links
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM ledger_accounts WHERE id = NEW.ledger_account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER ledger_links_same_workspace_upd BEFORE UPDATE ON ledger_links
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM ledger_accounts WHERE id = NEW.ledger_account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER budget_lines_same_workspace_ins BEFORE INSERT ON budget_lines
WHEN NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER budget_lines_same_workspace_upd BEFORE UPDATE ON budget_lines
WHEN NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER goals_same_workspace_ins BEFORE INSERT ON goals
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER goals_same_workspace_upd BEFORE UPDATE ON goals
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER attachments_same_workspace_ins BEFORE INSERT ON attachments
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER transaction_taxes_same_workspace_ins BEFORE INSERT ON transaction_taxes
WHEN (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id) IS NOT (SELECT workspace_id FROM taxes WHERE id = NEW.tax_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER journal_lines_same_workspace_ins BEFORE INSERT ON journal_lines
WHEN (SELECT workspace_id FROM journal_entries WHERE id = NEW.entry_id) IS NOT (SELECT workspace_id FROM ledger_accounts WHERE id = NEW.ledger_account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER invoice_payments_same_workspace_ins BEFORE INSERT ON invoice_payments
WHEN (SELECT workspace_id FROM invoices WHERE id = NEW.invoice_id) IS NOT (SELECT d.workspace_id FROM debt_entries e JOIN debts d ON d.id = e.debt_id WHERE e.id = NEW.debt_entry_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER statement_items_same_account_ins BEFORE INSERT ON statement_items
WHEN (SELECT account_id FROM statements WHERE id = NEW.statement_id) IS NOT (SELECT account_id FROM transactions WHERE id = NEW.transaction_id)
  OR (NEW.line_id IS NOT NULL AND NEW.statement_id IS NOT (SELECT statement_id FROM statement_lines WHERE id = NEW.line_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;

-- Los impuestos son contenido del movimiento: se sellan con él y no cambian en un periodo cerrado.
-- La imagen que se compara con el sello anterior pasa a incluirlos.
DROP VIEW sys_movement_image;
CREATE VIEW sys_movement_image AS
SELECT t.id AS transaction_id, json_object(
  't', json_object('id', t.id, 'workspace_id', t.workspace_id, 'account_id', t.account_id, 'seq', t.seq, 'kind', t.kind,
    'direction', t.direction, 'amount_minor', t.amount_minor, 'date', t.date, 'description', t.description,
    'notes', t.notes, 'status', t.status, 'void_reason', t.void_reason, 'voided_at', t.voided_at,
    'voided_with_batch', t.voided_with_batch, 'batch_id', t.batch_id, 'transfer_group_id', t.transfer_group_id,
    'recorded_at', t.recorded_at),
  'v', json((SELECT json_group_array(json_object('field_id', v.field_id, 'value_text', v.value_text,
      'value_number', CASE WHEN v.value_number IS NOT NULL THEN quote(v.value_number) END, 'value_date', v.value_date,
      'value_option_id', v.value_option_id, 'value_bool', v.value_bool))
    FROM transaction_field_values v WHERE v.transaction_id = t.id)),
  'x', json((SELECT json_group_array(json_array(x.tax_id, x.base_minor, x.amount_minor))
    FROM transaction_taxes x WHERE x.transaction_id = t.id))
) AS image FROM transactions t;
CREATE TRIGGER unsealed_tax_insert BEFORE INSERT ON transaction_taxes
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = NEW.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = NEW.transaction_id; END;
CREATE TRIGGER closed_tax_insert BEFORE INSERT ON transaction_taxes
WHEN EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = NEW.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER unsealed_tax_update BEFORE UPDATE ON transaction_taxes
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = OLD.transaction_id; END;
CREATE TRIGGER closed_tax_update BEFORE UPDATE ON transaction_taxes
WHEN EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER unsealed_tax_delete BEFORE DELETE ON transaction_taxes
WHEN NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = OLD.transaction_id; END;
CREATE TRIGGER closed_tax_delete BEFORE DELETE ON transaction_taxes
WHEN EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = OLD.transaction_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER transaction_taxes_key_immutable BEFORE UPDATE ON transaction_taxes
WHEN NEW.transaction_id IS NOT OLD.transaction_id OR NEW.tax_id IS NOT OLD.tax_id
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Asientos y facturas emitidas tampoco entran ni cambian en un periodo cerrado.
CREATE TRIGGER closed_journal_entries_insert BEFORE INSERT ON journal_entries
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_journal_entries_update BEFORE UPDATE ON journal_entries
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= min(OLD.date, NEW.date))
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_invoices_insert BEFORE INSERT ON invoices
WHEN NEW.kind = 'invoice' AND NEW.status <> 'draft'
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.issue_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_invoices_update BEFORE UPDATE ON invoices
WHEN NEW.kind = 'invoice' AND NEW.status IS NOT OLD.status
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.issue_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;

-- Un documento emitido no se corrige: se anula y se hace otro.
CREATE TRIGGER invoices_issued_immutable BEFORE UPDATE ON invoices
WHEN OLD.status <> 'draft' AND (NEW.status = 'draft' OR OLD.status = 'voided'
  OR NEW.id IS NOT OLD.id
  OR NEW.workspace_id IS NOT OLD.workspace_id
  OR NEW.kind IS NOT OLD.kind
  OR NEW.number IS NOT OLD.number
  OR NEW.contact_option_id IS NOT OLD.contact_option_id
  OR NEW.issue_date IS NOT OLD.issue_date
  OR NEW.due_date IS NOT OLD.due_date
  OR NEW.fiscal_number IS NOT OLD.fiscal_number
  OR NEW.category_option_id IS NOT OLD.category_option_id
  OR NEW.notes IS NOT OLD.notes
  OR NEW.subtotal_minor IS NOT OLD.subtotal_minor
  OR NEW.discount_minor IS NOT OLD.discount_minor
  OR NEW.tax_minor IS NOT OLD.tax_minor
  OR NEW.total_minor IS NOT OLD.total_minor
  OR NEW.quote_id IS NOT OLD.quote_id
  OR NEW.issued_at IS NOT OLD.issued_at
  OR NEW.created_at IS NOT OLD.created_at
  OR (OLD.debt_entry_id IS NOT NULL AND NEW.debt_entry_id IS NOT OLD.debt_entry_id))
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER invoice_lines_draft_only_insert BEFORE INSERT ON invoice_lines
WHEN (SELECT status FROM invoices WHERE id = NEW.invoice_id) <> 'draft'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'invoice_issued'); END;
CREATE TRIGGER invoice_lines_draft_only_update BEFORE UPDATE ON invoice_lines
WHEN (SELECT status FROM invoices WHERE id = OLD.invoice_id) <> 'draft'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'invoice_issued'); END;
CREATE TRIGGER invoice_lines_draft_only_delete BEFORE DELETE ON invoice_lines
WHEN (SELECT status FROM invoices WHERE id = OLD.invoice_id) <> 'draft'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'invoice_issued'); END;
CREATE TRIGGER journal_entries_immutable BEFORE UPDATE ON journal_entries
WHEN OLD.voided_at IS NOT NULL OR NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.number IS NOT OLD.number OR NEW.date IS NOT OLD.date OR NEW.memo IS NOT OLD.memo OR NEW.total_minor IS NOT OLD.total_minor OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER journal_lines_no_update BEFORE UPDATE ON journal_lines
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Una conciliación terminada queda fija hasta que se reabre.
CREATE TRIGGER statement_items_open_only_insert BEFORE INSERT ON statement_items
WHEN (SELECT status FROM statements WHERE id = NEW.statement_id) <> 'open'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'statement_done'); END;
CREATE TRIGGER statement_lines_open_only_insert BEFORE INSERT ON statement_lines
WHEN (SELECT status FROM statements WHERE id = NEW.statement_id) <> 'open'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'statement_done'); END;
CREATE TRIGGER statement_items_open_only_update BEFORE UPDATE ON statement_items
WHEN (SELECT status FROM statements WHERE id = OLD.statement_id) <> 'open'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'statement_done'); END;
CREATE TRIGGER statement_lines_open_only_update BEFORE UPDATE ON statement_lines
WHEN (SELECT status FROM statements WHERE id = OLD.statement_id) <> 'open'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'statement_done'); END;
CREATE TRIGGER statement_items_open_only_delete BEFORE DELETE ON statement_items
WHEN (SELECT status FROM statements WHERE id = OLD.statement_id) <> 'open'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'statement_done'); END;
CREATE TRIGGER statement_lines_open_only_delete BEFORE DELETE ON statement_lines
WHEN (SELECT status FROM statements WHERE id = OLD.statement_id) <> 'open'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'statement_done'); END;

-- El cargo de una deuda tampoco cambia de categoría. (Sustituye al de la 002, que no conocía esa columna.)
DROP TRIGGER debt_entries_immutable;
CREATE TRIGGER debt_entries_immutable BEFORE UPDATE ON debt_entries
WHEN NEW.id IS NOT OLD.id OR NEW.debt_id IS NOT OLD.debt_id OR NEW.kind IS NOT OLD.kind
  OR NEW.amount_minor IS NOT OLD.amount_minor OR NEW.date IS NOT OLD.date OR NEW.note IS NOT OLD.note
  OR NEW.transaction_id IS NOT OLD.transaction_id OR NEW.created_at IS NOT OLD.created_at
  OR NEW.category_option_id IS NOT OLD.category_option_id
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Solo crecen.
CREATE TRIGGER goal_moves_no_update BEFORE UPDATE ON goal_moves
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER attachment_blobs_no_update BEFORE UPDATE ON attachment_blobs
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER transaction_groups_no_update BEFORE UPDATE ON transaction_groups
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER invoice_payments_no_update BEFORE UPDATE ON invoice_payments
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER attachments_immutable BEFORE UPDATE ON attachments
WHEN NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.transaction_id IS NOT OLD.transaction_id OR NEW.sha256 IS NOT OLD.sha256 OR NEW.mime IS NOT OLD.mime OR NEW.size IS NOT OLD.size OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Nada se borra fuera del modo mantenimiento. Las excepciones son lo que aún es borrador: líneas de una
-- factura sin emitir, marcas de una conciliación abierta y los impuestos de un movimiento al editarlo.
CREATE TRIGGER no_delete_contacts BEFORE DELETE ON contacts
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_taxes BEFORE DELETE ON taxes
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_invoices BEFORE DELETE ON invoices
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_invoice_payments BEFORE DELETE ON invoice_payments
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_statements BEFORE DELETE ON statements
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_ledger_accounts BEFORE DELETE ON ledger_accounts
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_journal_entries BEFORE DELETE ON journal_entries
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_journal_lines BEFORE DELETE ON journal_lines
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_budget_lines BEFORE DELETE ON budget_lines
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_goals BEFORE DELETE ON goals
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_goal_moves BEFORE DELETE ON goal_moves
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_attachments BEFORE DELETE ON attachments
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_attachment_blobs BEFORE DELETE ON attachment_blobs
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_transaction_groups BEFORE DELETE ON transaction_groups
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
`},{version:5,name:`tejido`,sql:`-- src/data/migrations/005_tejido.sql
-- Tejido entre las partes y uso fiscal (docs/PLAN-0.2.md §9): enlaces contables con fecha, divisiones y
-- conciliación protegidas por la base, impuesto propuesto por categoría, perfil fiscal, comprobantes, lo
-- presentado, preguntas del contador y notas por cuenta.
--
-- Qué entra en el sello y qué no. El sello es del movimiento y no cambia: aquí no entra nada nuevo en él, así que
-- los sellos anteriores siguen valiendo. Lo que sí es una cifra que alguien firma se nota de otra forma:
--   · filings: la verificación compara cada fila con la copia que lleva su acción del historial, y content_hash
--     dice si las filas presentadas ya no son las mismas.
--   · vouchers, voucher_links, debt_entry_taxes, perfil, secuencias, enlaces y notas: entran en la huella del
--     libro y respetan el cierre donde cambiarían un mes cerrado.
--   · questions: es la conversación sobre el libro, no el libro. No entra en la huella: contestar una pregunta no
--     puede hacer que un informe impreso deje de coincidir.
-- Qué devoluciones del contador ya se aplicaron no lleva tabla: es su propia acción del historial (al final).

-- ───────────── Libros: el enlace vale desde una fecha ─────────────
-- Cambiar a qué cuenta va una categoría reescribiría los asientos de los meses cerrados. Ahora manda la fila más
-- reciente con from_date menor o igual que la fecha del asiento. '1000-01-01' = desde siempre.

CREATE TABLE ledger_links_v2 (
  workspace_id       TEXT NOT NULL REFERENCES workspaces (id),
  source             TEXT NOT NULL CHECK (source IN ('account', 'option_in', 'option_out', 'tax_in', 'tax_out')),
  source_id          TEXT NOT NULL,
  from_date          TEXT NOT NULL DEFAULT '1000-01-01' CHECK (from_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  ledger_account_id  TEXT NOT NULL REFERENCES ledger_accounts (id),
  PRIMARY KEY (workspace_id, source, source_id, from_date)
) STRICT, WITHOUT ROWID;
INSERT INTO ledger_links_v2 (workspace_id, source, source_id, ledger_account_id)
  SELECT workspace_id, source, source_id, ledger_account_id FROM ledger_links;
DROP TABLE ledger_links;
ALTER TABLE ledger_links_v2 RENAME TO ledger_links;
CREATE INDEX ledger_links_account ON ledger_links (ledger_account_id);

-- ───────────── Impuestos: vigencia, propuesta por categoría y ventas o compras a crédito ─────────────
-- Un cambio de ley no edita la fila: crea otra con su fecha y termina la anterior. NULL = sin límite.

ALTER TABLE taxes ADD COLUMN valid_from TEXT
  CHECK (valid_from IS NULL OR valid_from GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]');
ALTER TABLE taxes ADD COLUMN valid_to TEXT
  CHECK (valid_to IS NULL OR (valid_to GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]' AND (valid_from IS NULL OR valid_to >= valid_from)));

-- Impuestos que se proponen al anotar con una categoría. Es una propuesta: nunca se aplica sola.
CREATE TABLE option_taxes (
  option_id  TEXT NOT NULL REFERENCES field_options (id),
  direction  TEXT NOT NULL CHECK (direction IN ('in', 'out')),
  tax_id     TEXT NOT NULL REFERENCES taxes (id),
  PRIMARY KEY (option_id, direction, tax_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX option_taxes_tax ON option_taxes (tax_id);

-- Tipo de gasto o de ingreso de una categoría para los envíos (606 y 607): se pregunta una vez. Los códigos los
-- pone la norma y cambian: el esquema solo exige un número pequeño, la lista vive en src/core/fiscal.
CREATE TABLE option_fiscal (
  option_id      TEXT PRIMARY KEY NOT NULL REFERENCES field_options (id),
  purchase_type  INTEGER CHECK (purchase_type IS NULL OR purchase_type BETWEEN 1 AND 99),
  income_type    INTEGER CHECK (income_type IS NULL OR income_type BETWEEN 1 AND 99),
  updated_at     TEXT NOT NULL
) STRICT, WITHOUT ROWID;

-- Impuesto de un cargo sin movimiento (compra o venta a crédito): vive donde nace la obligación. Si la línea tiene
-- movimiento, el impuesto es del movimiento y está en transaction_taxes.
CREATE TABLE debt_entry_taxes (
  debt_entry_id  TEXT NOT NULL REFERENCES debt_entries (id),
  tax_id         TEXT NOT NULL REFERENCES taxes (id),
  base_minor     INTEGER NOT NULL CHECK (base_minor BETWEEN 0 AND 9007199254740991),
  amount_minor   INTEGER NOT NULL CHECK (amount_minor BETWEEN 0 AND 9007199254740991),
  PRIMARY KEY (debt_entry_id, tax_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX debt_entry_taxes_tax ON debt_entry_taxes (tax_id);

-- ───────────── Perfil fiscal ─────────────
-- Sin fila, el espacio no es fiscal. Con fecha, como los enlaces: quien cambia de régimen en enero sigue teniendo
-- el de antes en los meses anteriores. Régimen, tamaño y facturación son claves abiertas (cambian con la ley).

CREATE TABLE fiscal_profiles (
  workspace_id     TEXT NOT NULL REFERENCES workspaces (id),
  from_date        TEXT NOT NULL DEFAULT '1000-01-01' CHECK (from_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  legal_name       TEXT NOT NULL DEFAULT '',
  tax_id_kind      TEXT CHECK (tax_id_kind IS NULL OR tax_id_kind IN ('rnc', 'cedula')),
  tax_id           TEXT CHECK (tax_id IS NULL OR length(trim(tax_id)) > 0),               -- solo dígitos
  person           TEXT NOT NULL CHECK (person IN ('natural', 'company')),
  regime           TEXT NOT NULL CHECK (regime GLOB '[a-z]*' AND regime NOT GLOB '*[^a-z_]*'),   -- 'ordinary', 'rst_income'…
  size             TEXT CHECK (size IS NULL OR (size GLOB '[a-z]*' AND size NOT GLOB '*[^a-z_]*')),  -- 'micro', 'small'…
  fiscal_year_end  TEXT NOT NULL DEFAULT '12-31' CHECK (fiscal_year_end GLOB '[01][0-9]-[0-3][0-9]'),
  billing          TEXT NOT NULL DEFAULT 'none' CHECK (billing GLOB '[a-z]*' AND billing NOT GLOB '*[^a-z_]*'),  -- 'paper', 'electronic'…
  has_employees    INTEGER NOT NULL DEFAULT 0 CHECK (has_employees IN (0, 1)),
  created_at       TEXT NOT NULL,
  updated_at       TEXT NOT NULL,
  PRIMARY KEY (workspace_id, from_date),
  CHECK ((tax_id IS NULL) = (tax_id_kind IS NULL))
) STRICT, WITHOUT ROWID;

-- ───────────── Comprobantes ─────────────
-- Qué documento respalda qué. Guarda solo lo que no se puede deducir: el ITBIS y las retenciones están en lo que
-- enlaza. number NULL = la persona dijo que no tiene comprobante: no va al 606 y se suma aparte.
-- report_month es el mes en que se informa; nace de doc_date y puede ser uno posterior.

CREATE TABLE vouchers (
  id                 TEXT PRIMARY KEY NOT NULL,
  workspace_id       TEXT NOT NULL REFERENCES workspaces (id),
  side               TEXT NOT NULL CHECK (side IN ('received', 'issued')),
  number             TEXT CHECK (number IS NULL OR (length(number) BETWEEN 1 AND 50 AND number = upper(number) AND instr(number, ' ') = 0)),
  doc_date           TEXT NOT NULL CHECK (doc_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  report_month       TEXT NOT NULL CHECK (report_month GLOB '[12][0-9][0-9][0-9]-[01][0-9]' AND substr(report_month, 6) BETWEEN '01' AND '12'),
  contact_option_id  TEXT REFERENCES field_options (id),
  modifies           TEXT CHECK (modifies IS NULL OR length(trim(modifies)) > 0),          -- número que corrige una nota
  purchase_type      INTEGER CHECK (purchase_type IS NULL OR purchase_type BETWEEN 1 AND 99),
  income_type        INTEGER CHECK (income_type IS NULL OR income_type BETWEEN 1 AND 99),
  goods_minor        INTEGER NOT NULL DEFAULT 0 CHECK (goods_minor BETWEEN 0 AND 9007199254740991),       -- sin impuestos
  services_minor     INTEGER NOT NULL DEFAULT 0 CHECK (services_minor BETWEEN 0 AND 9007199254740991),
  selective_minor    INTEGER NOT NULL DEFAULT 0 CHECK (selective_minor BETWEEN 0 AND 9007199254740991),
  other_taxes_minor  INTEGER NOT NULL DEFAULT 0 CHECK (other_taxes_minor BETWEEN 0 AND 9007199254740991),
  tip_minor          INTEGER NOT NULL DEFAULT 0 CHECK (tip_minor BETWEEN 0 AND 9007199254740991),
  vat_to_cost_minor  INTEGER NOT NULL DEFAULT 0 CHECK (vat_to_cost_minor BETWEEN 0 AND 9007199254740991),
  source             TEXT NOT NULL DEFAULT 'typed' CHECK (source GLOB '[a-z]*' AND source NOT GLOB '*[^a-z_]*'),  -- 'qr', 'xml', 'invoice'
  voided_at          TEXT,
  void_code          INTEGER CHECK (void_code IS NULL OR void_code BETWEEN 1 AND 99),       -- motivo del 608, en los emitidos
  void_reason        TEXT,
  created_at         TEXT NOT NULL,
  updated_at         TEXT NOT NULL,
  CHECK (voided_at IS NOT NULL OR (void_code IS NULL AND void_reason IS NULL)),
  CHECK (number IS NOT NULL OR side = 'received')
) STRICT;
CREATE INDEX vouchers_month ON vouchers (workspace_id, side, report_month);
CREATE INDEX vouchers_number ON vouchers (workspace_id, number) WHERE number IS NOT NULL;
CREATE INDEX vouchers_contact ON vouchers (contact_option_id) WHERE contact_option_id IS NOT NULL;
-- Un número propio se usa una vez. En los recibidos puede repetirse (de dos suplidores, o anotado dos veces): se avisa.
CREATE UNIQUE INDEX vouchers_issued_once ON vouchers (workspace_id, number) WHERE side = 'issued' AND voided_at IS NULL;

-- Un comprobante puede respaldar varias cosas (mitad efectivo y mitad tarjeta) y un pago, varios comprobantes.
CREATE TABLE voucher_links (
  id              TEXT PRIMARY KEY NOT NULL,
  voucher_id      TEXT NOT NULL REFERENCES vouchers (id),
  transaction_id  TEXT REFERENCES transactions (id),
  debt_entry_id   TEXT REFERENCES debt_entries (id),
  invoice_id      TEXT REFERENCES invoices (id),
  created_at      TEXT NOT NULL,
  CHECK ((transaction_id IS NOT NULL) + (debt_entry_id IS NOT NULL) + (invoice_id IS NOT NULL) = 1)
) STRICT;
CREATE INDEX voucher_links_voucher ON voucher_links (voucher_id);
CREATE UNIQUE INDEX voucher_links_tx ON voucher_links (transaction_id, voucher_id) WHERE transaction_id IS NOT NULL;
CREATE UNIQUE INDEX voucher_links_entry ON voucher_links (debt_entry_id, voucher_id) WHERE debt_entry_id IS NOT NULL;
CREATE UNIQUE INDEX voucher_links_invoice ON voucher_links (invoice_id, voucher_id) WHERE invoice_id IS NOT NULL;

-- Nota de crédito: a qué factura corrige.
ALTER TABLE invoices ADD COLUMN related_invoice_id TEXT REFERENCES invoices (id)
  CHECK (related_invoice_id IS NULL OR kind = 'credit_note');
CREATE INDEX invoices_related ON invoices (related_invoice_id) WHERE related_invoice_id IS NOT NULL;

-- Numeración propia autorizada (serie B).
CREATE TABLE fiscal_sequences (
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  prefix        TEXT NOT NULL CHECK (prefix GLOB '[A-Z]*' AND prefix NOT GLOB '*[^A-Z0-9]*'),   -- 'B01'
  from_number   INTEGER NOT NULL CHECK (from_number >= 1),
  to_number     INTEGER NOT NULL CHECK (to_number <= 9999999999),
  next_number   INTEGER NOT NULL,
  expires_on    TEXT CHECK (expires_on IS NULL OR expires_on GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  closed_at     TEXT,                                                      -- se dejó de usar antes de agotarse
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  PRIMARY KEY (workspace_id, prefix, from_number),
  CHECK (to_number >= from_number),
  CHECK (next_number BETWEEN from_number AND to_number + 1)
) STRICT, WITHOUT ROWID;

-- ───────────── Presentado ─────────────
-- Qué se presentó, cuándo y con qué contenido. Varias filas del mismo periodo: la segunda es una rectificativa.
-- No respeta el cierre a propósito: diciembre se cierra y se presenta en enero.

CREATE TABLE filings (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  obligation    TEXT NOT NULL CHECK (length(obligation) > 0 AND obligation NOT GLOB '*[^a-z0-9_]*'),   -- '606', 'it1', 'ir17'…
  period        TEXT NOT NULL CHECK (period GLOB '[12][0-9][0-9][0-9]' OR period GLOB '[12][0-9][0-9][0-9]-[01][0-9]'),
  status        TEXT NOT NULL CHECK (status GLOB '[a-z]*' AND status NOT GLOB '*[^a-z_]*'),    -- 'filed', 'filed_zero', 'not_applicable'
  filed_at      TEXT NOT NULL CHECK (filed_at GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  reference     TEXT NOT NULL DEFAULT '',                                  -- código que da la Oficina Virtual
  content_hash  TEXT CHECK (content_hash IS NULL OR length(content_hash) > 0),   -- de las filas exportadas
  voided_at     TEXT,                                                      -- se marcó por error
  void_reason   TEXT,
  created_at    TEXT NOT NULL,
  CHECK (voided_at IS NOT NULL OR void_reason IS NULL)
) STRICT;
CREATE INDEX filings_period ON filings (workspace_id, period, obligation);

-- ───────────── Preguntas y notas del contador ─────────────

CREATE TABLE questions (
  id            TEXT PRIMARY KEY NOT NULL,
  workspace_id  TEXT NOT NULL REFERENCES workspaces (id),
  text          TEXT NOT NULL CHECK (length(trim(text)) > 0),
  asked_at      TEXT NOT NULL,
  answer        TEXT,
  answered_at   TEXT,
  closed_at     TEXT,
  CHECK ((answer IS NULL) = (answered_at IS NULL))
) STRICT;
CREATE INDEX questions_ws ON questions (workspace_id, closed_at, asked_at);

CREATE TABLE question_items (
  question_id     TEXT NOT NULL REFERENCES questions (id),
  transaction_id  TEXT NOT NULL REFERENCES transactions (id),
  PRIMARY KEY (question_id, transaction_id)
) STRICT, WITHOUT ROWID;
CREATE INDEX question_items_tx ON question_items (transaction_id);

-- Nota a un saldo: «esto es el depósito del local». Se escribe después de cerrar, así que el cierre no la impide.
CREATE TABLE ledger_notes (
  ledger_account_id  TEXT NOT NULL REFERENCES ledger_accounts (id),
  period             TEXT NOT NULL CHECK (period GLOB '[12][0-9][0-9][0-9]-[01][0-9]'),
  text               TEXT NOT NULL,                                        -- vacía = quitada
  created_at         TEXT NOT NULL,
  updated_at         TEXT NOT NULL,
  PRIMARY KEY (ledger_account_id, period)
) STRICT, WITHOUT ROWID;

-- ───────────── Triggers: todo lo enlazado es del mismo espacio ─────────────

CREATE TRIGGER ledger_links_same_workspace_ins BEFORE INSERT ON ledger_links
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM ledger_accounts WHERE id = NEW.ledger_account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER ledger_links_same_workspace_upd BEFORE UPDATE ON ledger_links
WHEN NEW.workspace_id IS NOT (SELECT workspace_id FROM ledger_accounts WHERE id = NEW.ledger_account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER option_taxes_same_workspace BEFORE INSERT ON option_taxes
WHEN (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.option_id) IS NOT (SELECT workspace_id FROM taxes WHERE id = NEW.tax_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER debt_entry_taxes_same_workspace BEFORE INSERT ON debt_entry_taxes
WHEN (SELECT d.workspace_id FROM debt_entries e JOIN debts d ON d.id = e.debt_id WHERE e.id = NEW.debt_entry_id) IS NOT (SELECT workspace_id FROM taxes WHERE id = NEW.tax_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER vouchers_same_workspace_ins BEFORE INSERT ON vouchers
WHEN NEW.contact_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.contact_option_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER vouchers_same_workspace_upd BEFORE UPDATE ON vouchers
WHEN NEW.contact_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.contact_option_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER voucher_links_same_workspace BEFORE INSERT ON voucher_links
WHEN (SELECT workspace_id FROM vouchers WHERE id = NEW.voucher_id) IS NOT CASE
    WHEN NEW.transaction_id IS NOT NULL THEN (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id)
    WHEN NEW.debt_entry_id IS NOT NULL THEN (SELECT d.workspace_id FROM debt_entries e JOIN debts d ON d.id = e.debt_id WHERE e.id = NEW.debt_entry_id)
    ELSE (SELECT workspace_id FROM invoices WHERE id = NEW.invoice_id) END
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER question_items_same_workspace BEFORE INSERT ON question_items
WHEN (SELECT workspace_id FROM questions WHERE id = NEW.question_id) IS NOT (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
-- La nota de crédito corrige una factura del mismo espacio, no una cotización ni otra nota.
CREATE TRIGGER invoices_related_same_workspace_ins BEFORE INSERT ON invoices
WHEN NEW.related_invoice_id IS NOT NULL
 AND NOT EXISTS (SELECT 1 FROM invoices i WHERE i.id = NEW.related_invoice_id AND i.workspace_id = NEW.workspace_id AND i.kind = 'invoice')
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')   -- al restaurar entran en cualquier orden
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER invoices_related_same_workspace_upd BEFORE UPDATE ON invoices
WHEN NEW.related_invoice_id IS NOT NULL
 AND NOT EXISTS (SELECT 1 FROM invoices i WHERE i.id = NEW.related_invoice_id AND i.workspace_id = NEW.workspace_id AND i.kind = 'invoice')
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;

-- ───────────── Triggers: divisiones, conciliación, fijos y deudas ─────────────

-- Las partes de una compra dividida son de la misma cuenta, fecha y sentido. Una parte anulada pudo quedarse con
-- la fecha de antes: no cuenta.
CREATE TRIGGER transaction_groups_same_purchase BEFORE INSERT ON transaction_groups
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND EXISTS (
  SELECT 1 FROM transaction_groups g JOIN transactions a ON a.id = g.transaction_id JOIN transactions n ON n.id = NEW.transaction_id
  WHERE g.group_id = NEW.group_id AND (a.account_id <> n.account_id
    OR (a.status = 'active' AND n.status = 'active' AND (a.date <> n.date OR a.direction <> n.direction))))
BEGIN SELECT RAISE(ABORT, 'split_mismatch'); END;

-- Lo conciliado y terminado cuadra con el banco: el movimiento no cambia de monto, fecha, sentido ni estado hasta
-- reabrir la conciliación. Los servicios lo comprueban antes; esto es la red.
CREATE TRIGGER reconciled_movement BEFORE UPDATE ON transactions
WHEN (NEW.amount_minor <> OLD.amount_minor OR NEW.date <> OLD.date OR NEW.status <> OLD.status
   OR NEW.kind <> OLD.kind OR NEW.direction <> OLD.direction)
 AND EXISTS (SELECT 1 FROM statement_items i JOIN statements s ON s.id = i.statement_id WHERE i.transaction_id = OLD.id AND s.status = 'done')
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'movement_reconciled'); END;

-- Una fecha de un fijo ya registrada no vuelve a quedar pendiente. Solo cambia de movimiento si el suyo se anuló:
-- así, volver a anotarlo o pasarlo a otra cuenta no la deja apuntando a algo que ya no cuenta.
DROP TRIGGER occurrences_posted_final;
CREATE TRIGGER occurrences_posted_final BEFORE UPDATE ON schedule_occurrences
WHEN NEW.schedule_id IS NOT OLD.schedule_id OR NEW.due_date IS NOT OLD.due_date
  OR (OLD.status = 'posted' AND (NEW.status <> 'posted' OR (NEW.transaction_id IS NOT OLD.transaction_id
    AND (SELECT status FROM transactions WHERE id = OLD.transaction_id) IS NOT 'voided')))
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER occurrences_same_workspace_upd BEFORE UPDATE ON schedule_occurrences
WHEN NEW.transaction_id IS NOT NULL AND NEW.transaction_id IS NOT OLD.transaction_id
 AND (SELECT workspace_id FROM schedules WHERE id = NEW.schedule_id) IS NOT (SELECT workspace_id FROM transactions WHERE id = NEW.transaction_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;

-- La fecha de un abono es la de su movimiento, si lo tiene: la de la línea se queda vieja al corregirlo.
DROP TRIGGER closed_debt_entry_update;
CREATE TRIGGER closed_debt_entry_update BEFORE UPDATE ON debt_entries
WHEN EXISTS (SELECT 1 FROM debts d JOIN period_closings c ON c.workspace_id = d.workspace_id AND c.reopened_at IS NULL
      AND c.through_date >= COALESCE((SELECT t.date FROM transactions t WHERE t.id = OLD.transaction_id), OLD.date) WHERE d.id = OLD.debt_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;

-- ───────────── Triggers: impuestos ─────────────

-- Un impuesto usado no cambia de tasa ni de clase: se termina y se crea otro. Así lo ya anotado sigue explicándose.
CREATE TRIGGER taxes_used_immutable BEFORE UPDATE ON taxes
WHEN (NEW.id <> OLD.id OR NEW.workspace_id <> OLD.workspace_id OR NEW.rate_bp <> OLD.rate_bp OR NEW.kind <> OLD.kind)
 AND (EXISTS (SELECT 1 FROM transaction_taxes WHERE tax_id = OLD.id)
   OR EXISTS (SELECT 1 FROM debt_entry_taxes WHERE tax_id = OLD.id)
   OR EXISTS (SELECT 1 FROM invoice_lines WHERE tax_id = OLD.id))
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER option_taxes_no_update BEFORE UPDATE ON option_taxes
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER debt_entry_taxes_no_movement BEFORE INSERT ON debt_entry_taxes
WHEN (SELECT transaction_id FROM debt_entries WHERE id = NEW.debt_entry_id) IS NOT NULL
BEGIN SELECT RAISE(ABORT, 'tax_not_applicable'); END;
CREATE TRIGGER debt_entry_taxes_key_immutable BEFORE UPDATE ON debt_entry_taxes
WHEN NEW.debt_entry_id IS NOT OLD.debt_entry_id OR NEW.tax_id IS NOT OLD.tax_id
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER closed_debt_tax_insert BEFORE INSERT ON debt_entry_taxes
WHEN EXISTS (SELECT 1 FROM debt_entries e JOIN debts d ON d.id = e.debt_id JOIN period_closings c ON c.workspace_id = d.workspace_id AND c.reopened_at IS NULL AND c.through_date >= e.date WHERE e.id = NEW.debt_entry_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_debt_tax_update BEFORE UPDATE ON debt_entry_taxes
WHEN EXISTS (SELECT 1 FROM debt_entries e JOIN debts d ON d.id = e.debt_id JOIN period_closings c ON c.workspace_id = d.workspace_id AND c.reopened_at IS NULL AND c.through_date >= e.date WHERE e.id = OLD.debt_entry_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_debt_tax_delete BEFORE DELETE ON debt_entry_taxes
WHEN EXISTS (SELECT 1 FROM debt_entries e JOIN debts d ON d.id = e.debt_id JOIN period_closings c ON c.workspace_id = d.workspace_id AND c.reopened_at IS NULL AND c.through_date >= e.date WHERE e.id = OLD.debt_entry_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;

-- ───────────── Triggers: lo que vale desde una fecha no reescribe lo cerrado ─────────────
-- El primer enlace (o el primer perfil) sí entra con el libro ya cerrado: antes no había nada que cambiar.

CREATE TRIGGER closed_ledger_link_insert BEFORE INSERT ON ledger_links
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.from_date)
 AND EXISTS (SELECT 1 FROM ledger_links l WHERE l.workspace_id = NEW.workspace_id AND l.source = NEW.source AND l.source_id = NEW.source_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_ledger_link_update BEFORE UPDATE ON ledger_links
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND c.through_date >= min(OLD.from_date, NEW.from_date))
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_ledger_link_delete BEFORE DELETE ON ledger_links
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND c.through_date >= OLD.from_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_fiscal_profile_insert BEFORE INSERT ON fiscal_profiles
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.from_date)
 AND EXISTS (SELECT 1 FROM fiscal_profiles p WHERE p.workspace_id = NEW.workspace_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
-- El nombre y el documento se corrigen siempre; lo que cambia las cuentas de un mes, no.
CREATE TRIGGER closed_fiscal_profile_update BEFORE UPDATE ON fiscal_profiles
WHEN (NEW.person IS NOT OLD.person OR NEW.regime IS NOT OLD.regime OR NEW.size IS NOT OLD.size
   OR NEW.fiscal_year_end IS NOT OLD.fiscal_year_end OR NEW.billing IS NOT OLD.billing)
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND c.through_date >= OLD.from_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER fiscal_profiles_key_immutable BEFORE UPDATE ON fiscal_profiles
WHEN NEW.workspace_id IS NOT OLD.workspace_id OR NEW.from_date IS NOT OLD.from_date OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- ───────────── Triggers: comprobantes y cierre ─────────────
-- Un comprobante pertenece al mes en que se informa: por su fecha si es la de ese mes y, si se informa en uno
-- posterior, hasta que ese mes se cierre entero. Así, una factura de diciembre que llega en enero entra en enero.

CREATE TRIGGER closed_voucher_insert BEFORE INSERT ON vouchers
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >=
      CASE WHEN substr(NEW.doc_date, 1, 7) = NEW.report_month THEN NEW.doc_date ELSE date(NEW.report_month || '-01', '+1 month', '-1 day') END)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
-- En lo cerrado, lo único que se le puede hacer es anularlo diciendo por qué.
CREATE TRIGGER closed_voucher_update BEFORE UPDATE ON vouchers
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND (
        c.through_date >= CASE WHEN substr(OLD.doc_date, 1, 7) = OLD.report_month THEN OLD.doc_date ELSE date(OLD.report_month || '-01', '+1 month', '-1 day') END
     OR c.through_date >= CASE WHEN substr(NEW.doc_date, 1, 7) = NEW.report_month THEN NEW.doc_date ELSE date(NEW.report_month || '-01', '+1 month', '-1 day') END))
 AND NOT (OLD.voided_at IS NULL AND NEW.voided_at IS NOT NULL AND (NEW.void_code IS NOT NULL OR length(trim(COALESCE(NEW.void_reason, ''))) > 0)
   AND NEW.number IS OLD.number AND NEW.doc_date IS OLD.doc_date AND NEW.report_month IS OLD.report_month
   AND NEW.contact_option_id IS OLD.contact_option_id AND NEW.modifies IS OLD.modifies
   AND NEW.purchase_type IS OLD.purchase_type AND NEW.income_type IS OLD.income_type
   AND NEW.goods_minor IS OLD.goods_minor AND NEW.services_minor IS OLD.services_minor
   AND NEW.selective_minor IS OLD.selective_minor AND NEW.other_taxes_minor IS OLD.other_taxes_minor
   AND NEW.tip_minor IS OLD.tip_minor AND NEW.vat_to_cost_minor IS OLD.vat_to_cost_minor AND NEW.source IS OLD.source)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER vouchers_immutable BEFORE UPDATE ON vouchers
WHEN NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.side IS NOT OLD.side OR NEW.created_at IS NOT OLD.created_at
  -- El de una factura es copia de ella, y una factura emitida no cambia.
  OR (OLD.source = 'invoice' AND (NEW.source IS NOT OLD.source OR NEW.number IS NOT OLD.number OR NEW.doc_date IS NOT OLD.doc_date))
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER closed_voucher_link_insert BEFORE INSERT ON voucher_links
WHEN EXISTS (SELECT 1 FROM vouchers v JOIN period_closings c ON c.workspace_id = v.workspace_id AND c.reopened_at IS NULL AND c.through_date >=
      CASE WHEN substr(v.doc_date, 1, 7) = v.report_month THEN v.doc_date ELSE date(v.report_month || '-01', '+1 month', '-1 day') END WHERE v.id = NEW.voucher_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER closed_voucher_link_delete BEFORE DELETE ON voucher_links
WHEN EXISTS (SELECT 1 FROM vouchers v JOIN period_closings c ON c.workspace_id = v.workspace_id AND c.reopened_at IS NULL AND c.through_date >=
      CASE WHEN substr(v.doc_date, 1, 7) = v.report_month THEN v.doc_date ELSE date(v.report_month || '-01', '+1 month', '-1 day') END WHERE v.id = OLD.voucher_id)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER voucher_links_no_update BEFORE UPDATE ON voucher_links
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- ───────────── Triggers: facturas con nota de crédito ─────────────
-- Sustituyen a los de la 004, que solo conocían la factura.

DROP TRIGGER closed_invoices_insert;
CREATE TRIGGER closed_invoices_insert BEFORE INSERT ON invoices
WHEN NEW.kind <> 'quote' AND NEW.status <> 'draft'
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.issue_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
DROP TRIGGER closed_invoices_update;
CREATE TRIGGER closed_invoices_update BEFORE UPDATE ON invoices
WHEN NEW.kind <> 'quote' AND NEW.status IS NOT OLD.status
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.issue_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
CREATE TRIGGER invoices_related_immutable BEFORE UPDATE ON invoices
WHEN OLD.status <> 'draft' AND NEW.related_invoice_id IS NOT OLD.related_invoice_id
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- ───────────── Triggers: lo que solo crece ─────────────

-- Un número propio no se vuelve a usar: el siguiente nunca baja.
CREATE TRIGGER fiscal_sequences_monotonic BEFORE UPDATE ON fiscal_sequences
WHEN NEW.next_number < OLD.next_number OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.prefix IS NOT OLD.prefix
  OR NEW.from_number IS NOT OLD.from_number OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
-- De lo presentado solo cambia si se marcó por error.
CREATE TRIGGER filings_immutable BEFORE UPDATE ON filings
WHEN OLD.voided_at IS NOT NULL OR NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.obligation IS NOT OLD.obligation
  OR NEW.period IS NOT OLD.period OR NEW.status IS NOT OLD.status OR NEW.filed_at IS NOT OLD.filed_at OR NEW.reference IS NOT OLD.reference
  OR NEW.content_hash IS NOT OLD.content_hash OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER questions_immutable BEFORE UPDATE ON questions
WHEN NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.text IS NOT OLD.text OR NEW.asked_at IS NOT OLD.asked_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER question_items_no_update BEFORE UPDATE ON question_items
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER ledger_notes_key_immutable BEFORE UPDATE ON ledger_notes
WHEN NEW.ledger_account_id IS NOT OLD.ledger_account_id OR NEW.period IS NOT OLD.period OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Nada se borra fuera del modo mantenimiento. Las excepciones son conjuntos cuyo rastro queda en el historial:
-- enlaces contables y de comprobante, e impuestos propuestos o de un cargo.
CREATE TRIGGER no_delete_option_fiscal BEFORE DELETE ON option_fiscal
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_fiscal_profiles BEFORE DELETE ON fiscal_profiles
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_vouchers BEFORE DELETE ON vouchers
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_fiscal_sequences BEFORE DELETE ON fiscal_sequences
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_filings BEFORE DELETE ON filings
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_questions BEFORE DELETE ON questions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_question_items BEFORE DELETE ON question_items
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_ledger_notes BEFORE DELETE ON ledger_notes
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;

-- ───────────── Devolución del contador ─────────────
-- Aplicar una devolución es una acción del historial ('review_apply', entity_id = id del archivo), que ya va en la
-- cadena. Con esto la base no deja aplicar la misma dos veces, ni con dos ventanas abiertas.
CREATE UNIQUE INDEX audit_review_once ON audit_log (workspace_id, entity_id) WHERE action = 'review_apply';
`},{version:6,name:`vida_diaria`,sql:`-- src/data/migrations/006_vida_diaria.sql
-- El dinero de cada día (docs/PLAN-0.2.md §9.4): suscripciones, corte y límite de una tarjeta, y san.
-- «Hasta que cobres», gastos hormiga, doble sueldo y el perfil no llevan tabla: se calculan o son ajustes del espacio.
--
-- Nada de esto entra en el sello de un movimiento. Las cinco tablas y la columna nueva entran en la huella del libro.

-- ───────────── Suscripciones ─────────────
-- Una suscripción ES un fijo de salida; esta fila lo marca y guarda lo que un fijo no sabe. Cancelarla termina el fijo
-- (ended_at) y apunta aquí la fecha, para poder decir que se cobró después.

CREATE TABLE subscriptions (
  schedule_id    TEXT PRIMARY KEY NOT NULL REFERENCES schedules (id),
  trial_ends_on  TEXT CHECK (trial_ends_on IS NULL OR trial_ends_on GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  cancelled_on   TEXT CHECK (cancelled_on IS NULL OR cancelled_on GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  unmarked_at    TEXT,                                                     -- dejó de tratarse como suscripción
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL
) STRICT, WITHOUT ROWID;

-- ───────────── Tarjeta: corte y límite ─────────────
-- Días del mes; en un mes más corto valen el último. Los dos NULL: se quitaron.

CREATE TABLE card_terms (
  account_id   TEXT PRIMARY KEY NOT NULL REFERENCES accounts (id),
  closing_day  INTEGER CHECK (closing_day IS NULL OR closing_day BETWEEN 1 AND 31),
  due_day      INTEGER CHECK (due_day IS NULL OR due_day BETWEEN 1 AND 31),
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL,
  CHECK ((closing_day IS NULL) = (due_day IS NULL))
) STRICT, WITHOUT ROWID;

-- ───────────── San ─────────────
-- Lo que se pone en un san no es un gasto ni la mano un ingreso: son transferencias con una cuenta que guarda ese dinero.
-- Su saldo dice la posición: a favor me deben, en contra debo. held_for la distingue de las cuentas de la persona: no
-- sale entre ellas ni suma en el total.

ALTER TABLE accounts ADD COLUMN held_for TEXT CHECK (held_for IS NULL OR held_for IN ('san'));

CREATE TABLE sans (
  id                TEXT PRIMARY KEY NOT NULL,
  workspace_id      TEXT NOT NULL REFERENCES workspaces (id),
  account_id        TEXT UNIQUE REFERENCES accounts (id),                  -- NULL: solo lo organizo, no tengo número
  name              TEXT NOT NULL CHECK (length(trim(name)) > 0),
  holder_option_id  TEXT REFERENCES field_options (id),                    -- quién lo lleva, si no soy yo
  organizer         INTEGER NOT NULL DEFAULT 0 CHECK (organizer IN (0, 1)),
  quota_minor       INTEGER NOT NULL CHECK (quota_minor BETWEEN 1 AND 9007199254740991),
  numbers           INTEGER NOT NULL CHECK (numbers BETWEEN 2 AND 100),
  mine              TEXT NOT NULL CHECK (json_valid(mine) AND json_type(mine) = 'array'),   -- mis números
  freq              TEXT NOT NULL CHECK (freq IN ('day', 'week', 'month')),
  every             INTEGER NOT NULL DEFAULT 1 CHECK (every BETWEEN 1 AND 366),
  days              TEXT CHECK (days IS NULL OR (json_valid(days) AND json_type(days) = 'array')),
  start_date        TEXT NOT NULL CHECK (start_date GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),
  prior_rounds      INTEGER NOT NULL DEFAULT 0 CHECK (prior_rounds BETWEEN 0 AND numbers),  -- ya habían pasado
  notes             TEXT NOT NULL DEFAULT '',
  closed_at         TEXT,
  created_at        TEXT NOT NULL,
  updated_at        TEXT NOT NULL,
  CHECK (organizer = 1 OR account_id IS NOT NULL)
) STRICT;
CREATE INDEX sans_ws ON sans (workspace_id, closed_at);

-- Quién tiene cada número. Solo los que se saben.
CREATE TABLE san_members (
  san_id      TEXT NOT NULL REFERENCES sans (id),
  number      INTEGER NOT NULL CHECK (number BETWEEN 1 AND 100),
  name        TEXT NOT NULL,                                               -- vacío = quitado
  updated_at  TEXT NOT NULL,
  PRIMARY KEY (san_id, number)
) STRICT, WITHOUT ROWID;

-- Quien lo organiza marca quién puso en cada ronda. No es dinero suyo: no toca ninguna cuenta.
CREATE TABLE san_payments (
  san_id      TEXT NOT NULL REFERENCES sans (id),
  round       INTEGER NOT NULL CHECK (round BETWEEN 1 AND 100),
  number      INTEGER NOT NULL CHECK (number BETWEEN 1 AND 100),
  paid_on     TEXT CHECK (paid_on IS NULL OR paid_on GLOB '[12][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]'),  -- NULL = se desmarcó
  updated_at  TEXT NOT NULL,
  PRIMARY KEY (san_id, round, number)
) STRICT, WITHOUT ROWID;

-- ───────────── Triggers ─────────────

CREATE TRIGGER subscriptions_expense_only BEFORE INSERT ON subscriptions
WHEN (SELECT kind FROM schedules WHERE id = NEW.schedule_id) IS NOT 'expense'
BEGIN SELECT RAISE(ABORT, 'schedule_invalid'); END;
CREATE TRIGGER subscriptions_key_immutable BEFORE UPDATE ON subscriptions
WHEN NEW.schedule_id IS NOT OLD.schedule_id OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER card_terms_key_immutable BEFORE UPDATE ON card_terms
WHEN NEW.account_id IS NOT OLD.account_id OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- Una cuenta no pasa a ser de un san ni deja de serlo: su historia cambiaría de sentido.
CREATE TRIGGER accounts_held_for_immutable BEFORE UPDATE ON accounts
WHEN NEW.held_for IS NOT OLD.held_for
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

CREATE TRIGGER sans_same_workspace_ins BEFORE INSERT ON sans
WHEN (NEW.account_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM accounts WHERE id = NEW.account_id AND workspace_id = NEW.workspace_id AND held_for IS 'san'))
  OR (NEW.holder_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.holder_option_id))
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
CREATE TRIGGER sans_same_workspace_upd BEFORE UPDATE ON sans
WHEN NEW.holder_option_id IS NOT NULL AND NEW.workspace_id IS NOT (SELECT f.workspace_id FROM field_options o JOIN fields f ON f.id = o.field_id WHERE o.id = NEW.holder_option_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;
-- La cuota, los números y las fechas son el trato. Cambiarlos reescribiría lo ya puesto: se cierra y se empieza otro.
CREATE TRIGGER sans_terms_immutable BEFORE UPDATE ON sans
WHEN NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.account_id IS NOT OLD.account_id
  OR NEW.organizer IS NOT OLD.organizer OR NEW.quota_minor IS NOT OLD.quota_minor OR NEW.numbers IS NOT OLD.numbers
  OR NEW.mine IS NOT OLD.mine OR NEW.freq IS NOT OLD.freq OR NEW.every IS NOT OLD.every OR NEW.days IS NOT OLD.days
  OR NEW.start_date IS NOT OLD.start_date OR NEW.prior_rounds IS NOT OLD.prior_rounds OR NEW.created_at IS NOT OLD.created_at
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
CREATE TRIGGER san_members_in_range BEFORE INSERT ON san_members
WHEN NEW.number > (SELECT numbers FROM sans WHERE id = NEW.san_id)
BEGIN SELECT RAISE(ABORT, 'san_invalid'); END;
CREATE TRIGGER san_payments_in_range BEFORE INSERT ON san_payments
WHEN max(NEW.round, NEW.number) > (SELECT numbers FROM sans WHERE id = NEW.san_id)
BEGIN SELECT RAISE(ABORT, 'san_invalid'); END;

-- Nada se borra fuera del modo mantenimiento.
CREATE TRIGGER no_delete_subscriptions BEFORE DELETE ON subscriptions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_card_terms BEFORE DELETE ON card_terms
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_sans BEFORE DELETE ON sans
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_san_members BEFORE DELETE ON san_members
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
CREATE TRIGGER no_delete_san_payments BEFORE DELETE ON san_payments
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'delete_forbidden'); END;
`},{version:7,name:`adjuntos`,sql:`-- Índice de los archivos de un movimiento, quitados incluidos: la ficha enseña también lo que se quitó y con el
-- índice de la 004 (solo los que siguen puestos) recorría la tabla entera. No cambia tablas ni datos.
DROP INDEX attachments_tx;
CREATE INDEX attachments_tx ON attachments (transaction_id);
`},{version:8,name:`fiscal`,sql:`-- src/data/migrations/008_fiscal.sql
-- Lo que las reglas de la DGII preguntan y la 005 no guardaba (ARCHITECTURE.md 3.16). Va en JSON porque la lista cambia con
-- cada norma y nada de ello se busca ni se suma: la forma la comprueba el servicio.

-- Negocio de único dueño, si paga ITBIS, desde qué mes declara, saldo a favor con el que empieza… y a qué se contestó «no sé».
ALTER TABLE fiscal_profiles ADD COLUMN details TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(details));
-- Forma de pago, tipo de retención, para qué fue la compra, lo que se estimó al leer un QR…
ALTER TABLE vouchers ADD COLUMN details TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(details));
-- Lo que decía la declaración al presentarla: el saldo a favor del IT-1 pasa al mes siguiente.
ALTER TABLE filings ADD COLUMN figures TEXT CHECK (figures IS NULL OR json_valid(figures));

-- Los libros los buscan en todo el espacio y son pocos.
CREATE INDEX vouchers_to_cost ON vouchers (workspace_id) WHERE vat_to_cost_minor > 0;
CREATE INDEX vouchers_notes ON vouchers (workspace_id) WHERE substr(number, 2, 2) IN ('04', '34');

-- El mismo número en otro movimiento: se mira al guardar y al hacer el mes, y recorría el campo entero.
CREATE INDEX tfv_text ON transaction_field_values (field_id, value_text) WHERE value_text IS NOT NULL;

-- El 608 sale de los anulados en el mes.
CREATE INDEX vouchers_voided ON vouchers (workspace_id, voided_at) WHERE voided_at IS NOT NULL;

-- Los mismos de la 005, con las columnas nuevas.
DROP TRIGGER closed_fiscal_profile_update;
CREATE TRIGGER closed_fiscal_profile_update BEFORE UPDATE ON fiscal_profiles
WHEN (NEW.person IS NOT OLD.person OR NEW.regime IS NOT OLD.regime OR NEW.size IS NOT OLD.size
   OR NEW.fiscal_year_end IS NOT OLD.fiscal_year_end OR NEW.billing IS NOT OLD.billing OR NEW.details IS NOT OLD.details)
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND c.through_date >= OLD.from_date)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
DROP TRIGGER closed_voucher_update;
CREATE TRIGGER closed_voucher_update BEFORE UPDATE ON vouchers
WHEN EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = OLD.workspace_id AND c.reopened_at IS NULL AND (
        c.through_date >= CASE WHEN substr(OLD.doc_date, 1, 7) = OLD.report_month THEN OLD.doc_date ELSE date(OLD.report_month || '-01', '+1 month', '-1 day') END
     OR c.through_date >= CASE WHEN substr(NEW.doc_date, 1, 7) = NEW.report_month THEN NEW.doc_date ELSE date(NEW.report_month || '-01', '+1 month', '-1 day') END))
 AND NOT (OLD.voided_at IS NULL AND NEW.voided_at IS NOT NULL AND (NEW.void_code IS NOT NULL OR length(trim(COALESCE(NEW.void_reason, ''))) > 0)
   AND NEW.number IS OLD.number AND NEW.doc_date IS OLD.doc_date AND NEW.report_month IS OLD.report_month
   AND NEW.contact_option_id IS OLD.contact_option_id AND NEW.modifies IS OLD.modifies
   AND NEW.purchase_type IS OLD.purchase_type AND NEW.income_type IS OLD.income_type
   AND NEW.goods_minor IS OLD.goods_minor AND NEW.services_minor IS OLD.services_minor
   AND NEW.selective_minor IS OLD.selective_minor AND NEW.other_taxes_minor IS OLD.other_taxes_minor
   AND NEW.tip_minor IS OLD.tip_minor AND NEW.vat_to_cost_minor IS OLD.vat_to_cost_minor AND NEW.source IS OLD.source
   AND NEW.details IS OLD.details)
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;
DROP TRIGGER filings_immutable;
CREATE TRIGGER filings_immutable BEFORE UPDATE ON filings
WHEN OLD.voided_at IS NOT NULL OR NEW.id IS NOT OLD.id OR NEW.workspace_id IS NOT OLD.workspace_id OR NEW.obligation IS NOT OLD.obligation
  OR NEW.period IS NOT OLD.period OR NEW.status IS NOT OLD.status OR NEW.filed_at IS NOT OLD.filed_at OR NEW.reference IS NOT OLD.reference
  OR NEW.content_hash IS NOT OLD.content_hash OR NEW.created_at IS NOT OLD.created_at OR NEW.figures IS NOT OLD.figures
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;
`},{version:9,name:`fijos`,sql:`-- src/data/migrations/009_fijos.sql
-- Dos reglas de los fijos que impedían volver atrás. Ninguna tabla cambia de forma.

-- 1. Una fecha registrada por error vuelve a pedirse al deshacerla (schedules.undo).
-- La 005 no lo dejaba nunca: deshacer un «Pagado» perdía la fecha sin que nadie la hubiera pagado. Ahora puede volver a
-- «pending», y solo a eso, en dos casos: su movimiento está anulado, o se enlazó a mano (consta en el historial) y el
-- movimiento se queda como estaba. Con un movimiento vivo que anotó el fijo sigue siendo definitiva.
DROP TRIGGER occurrences_posted_final;
CREATE TRIGGER occurrences_posted_final BEFORE UPDATE ON schedule_occurrences
WHEN NEW.schedule_id IS NOT OLD.schedule_id OR NEW.due_date IS NOT OLD.due_date
  OR (OLD.status = 'posted' AND NEW.status = 'skipped')
  OR (OLD.status = 'posted' AND NEW.transaction_id IS NOT OLD.transaction_id
    AND (SELECT status FROM transactions WHERE id = OLD.transaction_id) IS NOT 'voided'
    AND NOT (NEW.status = 'pending' AND EXISTS (
      SELECT 1 FROM audit_log_changes c JOIN audit_log a ON a.id = c.action_id
      WHERE c.entity_id = OLD.schedule_id AND c.path = 'occurrence:' || OLD.due_date
        AND c.new_value = '"' || OLD.transaction_id || '"' AND a.message = 'audit.schedule.link')))
BEGIN SELECT RAISE(ABORT, 'immutable_column'); END;

-- 2. Un respaldo con un fijo que fue suscripción se puede restaurar.
-- Al desmarcarla su fila se queda, y el fijo puede pasar después a transferencia o a ingreso. La 006 rechazaba esa fila al
-- volver a entrar, y con ella el respaldo entero. Al restaurar no se mira; marcar un fijo sigue pidiendo que sea un gasto.
DROP TRIGGER subscriptions_expense_only;
CREATE TRIGGER subscriptions_expense_only BEFORE INSERT ON subscriptions
WHEN (SELECT kind FROM schedules WHERE id = NEW.schedule_id) IS NOT 'expense'
 AND NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
BEGIN SELECT RAISE(ABORT, 'schedule_invalid'); END;
`},{version:10,name:`mantenimiento`,sql:`-- src/data/migrations/010_mantenimiento.sql
-- Acelera la inserción masiva en modo mantenimiento (restaurar respaldo, instalar libro de ejemplo) sin quitar
-- ninguna garantía del uso normal:
--   1. Los disparadores de alta ponen la comprobación de sys.maintenance PRIMERO para cortar en corto.
--   2. tx_same_workspace y tfv_type_check_ins también respetan sys.maintenance; al salir de mantenimiento,
--      leaveMaintenance comprueba ambas invariantes en bloque antes del COMMIT.

DROP TRIGGER tx_same_workspace;
CREATE TRIGGER tx_same_workspace BEFORE INSERT ON transactions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND NEW.workspace_id IS NOT (SELECT workspace_id FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'workspace_mismatch'); END;

DROP TRIGGER tx_seq_reserved;
CREATE TRIGGER tx_seq_reserved BEFORE INSERT ON transactions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND NEW.seq <> (SELECT next_seq - 1 FROM accounts WHERE id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'seq_not_reserved'); END;

DROP TRIGGER closed_tx_insert;
CREATE TRIGGER closed_tx_insert BEFORE INSERT ON transactions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND EXISTS (SELECT 1 FROM period_closings c WHERE c.workspace_id = NEW.workspace_id AND c.reopened_at IS NULL AND c.through_date >= NEW.date)
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;

DROP TRIGGER unsealed_tx_insert;
CREATE TRIGGER unsealed_tx_insert AFTER INSERT ON transactions
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = NEW.id)
BEGIN INSERT INTO sys_unsealed (transaction_id, before) VALUES (NEW.id, NULL); END;

DROP TRIGGER tfv_type_check_ins;
CREATE TRIGGER tfv_type_check_ins BEFORE INSERT ON transaction_field_values
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND CASE (SELECT type FROM fields WHERE id = NEW.field_id)
       WHEN 'text'   THEN NEW.value_text IS NULL
       WHEN 'number' THEN NEW.value_number IS NULL
       WHEN 'date'   THEN NEW.value_date IS NULL
       WHEN 'bool'   THEN NEW.value_bool IS NULL
       WHEN 'list'   THEN NEW.value_option_id IS NULL
            OR (SELECT field_id FROM field_options WHERE id = NEW.value_option_id) IS NOT NEW.field_id
       ELSE 1 END
BEGIN SELECT RAISE(ABORT, 'field_value_type_mismatch'); END;

DROP TRIGGER closed_tfv_insert;
CREATE TRIGGER closed_tfv_insert BEFORE INSERT ON transaction_field_values
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND EXISTS (SELECT 1 FROM transactions t JOIN period_closings c ON c.workspace_id = t.workspace_id AND c.reopened_at IS NULL AND c.through_date >= t.date WHERE t.id = NEW.transaction_id)
BEGIN SELECT RAISE(ABORT, 'period_closed'); END;

DROP TRIGGER unsealed_tfv_insert;
CREATE TRIGGER unsealed_tfv_insert BEFORE INSERT ON transaction_field_values
WHEN NOT EXISTS (SELECT 1 FROM settings WHERE scope_id = '' AND key = 'sys.maintenance')
 AND NOT EXISTS (SELECT 1 FROM sys_unsealed WHERE transaction_id = NEW.transaction_id)
BEGIN INSERT INTO sys_unsealed (transaction_id, before) SELECT transaction_id, image FROM sys_movement_image WHERE transaction_id = NEW.transaction_id; END;
`},{version:11,name:`asistente`,sql:`-- src/data/migrations/011_asistente.sql
-- Lo que una IA dejó esperando en una tarjeta, y lo que entró solo (para no anotarlo dos veces si lo repite y para los
-- topes por hora). Es del aparato: no viaja en un respaldo. No guarda pasos para deshacer: salen del historial.
CREATE TABLE agent_proposals (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  connection_id TEXT,                 -- NULL: el asistente de dentro
  actor TEXT NOT NULL,                -- JSON: por dónde llegó y quién dijo ser
  tool TEXT NOT NULL,
  request TEXT NOT NULL,              -- huella de la herramienta, los datos y el libro
  plan TEXT NOT NULL,                 -- JSON: las llamadas que se repiten al aceptar
  preview TEXT NOT NULL,              -- JSON: lo que salió al ensayar
  reasons TEXT NOT NULL,              -- JSON: por qué no entró solo
  status TEXT NOT NULL CHECK (status IN ('pending', 'accepted', 'discarded', 'entered')),
  group_id TEXT,                      -- lo que comparte en el historial lo que entró
  reply TEXT NOT NULL,                -- lo que se contestó
  changes INTEGER NOT NULL,
  voids INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  decided_at TEXT
) STRICT;
CREATE INDEX agent_proposals_by_space ON agent_proposals (workspace_id, status, created_at);
CREATE INDEX agent_proposals_by_connection ON agent_proposals (connection_id, created_at);
`},{version:12,name:`rapidez`,sql:`-- Con libros grandes.

-- Los conceptos de costumbre (services/habits.ts) se juntaban ordenando el libro entero en cada captura, y el
-- asistente lo hacía en cada apunte: aquí ya salen juntos. Empieza por el concepto y no por el espacio para que
-- ninguna otra consulta lo tome por el suyo.
CREATE INDEX tx_concept ON transactions (lower(description), kind, workspace_id, date, recorded_at, id, seq)
  WHERE status = 'active' AND kind IN ('income', 'expense');

-- \`kind\` al final: «los últimos N de entradas y salidas» se cuentan sin abrir las filas. El orden no cambia.
DROP INDEX tx_ws_status;
CREATE INDEX tx_ws_status ON transactions (workspace_id, status, date, recorded_at, id, kind);

-- Los nombres fusionados con cada opción. Sin él, la lista de personas recorría todas las opciones por cada una.
CREATE INDEX field_options_merged ON field_options (merged_into_id) WHERE merged_into_id IS NOT NULL;
`}];ae.reduce((e,t)=>Math.max(e,t.version),0);var oe=`CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  checksum    TEXT NOT NULL,
  applied_at  TEXT NOT NULL
) STRICT;`,se=new Map;function ce(e){let t=se.get(e.sql);return t===void 0&&(t=m(e.sql),se.set(e.sql,t)),t}function le(e){e.forEach((e,t)=>{if(e.version!==t+1)throw Error(`Migraciones mal ordenadas: se esperaba la versión ${t+1} y llegó ${e.version}`)})}async function ue(e){let t=await e.get(`PRAGMA user_version`);return Number(t?.user_version??0)}async function de(e,t={}){let n=t.migrations??ae,r=t.now??(()=>new Date);le(n);let i=n.length,a=await ue(e);if(a>i)throw new d(`db_from_newer_version`,{current:a,supported:i});a>0&&await fe(e,n.slice(0,a));let o=n.slice(a);if(o.length===0)return{from:a,to:a,applied:[]};a>0&&t.beforeMigrate&&await t.beforeMigrate({from:a,to:i});let s=[];for(let t of o)await pe(e,t,r()),s.push(t.version);return{from:a,to:i,applied:s}}async function fe(e,t){let n=await e.get(`SELECT 1 AS ok FROM sqlite_master WHERE type = 'table' AND name = 'schema_migrations'`)?await e.all(`SELECT version, checksum FROM schema_migrations ORDER BY version`):[],r=new Map(n.map(e=>[Number(e.version),String(e.checksum)]));for(let e of t){let t=ce(e),n=r.get(e.version)??null;if(n!==t)throw new d(`migration_checksum`,{version:e.version,name:e.name,expected:t,actual:n})}}async function pe(e,t,n){await e.exec(`BEGIN IMMEDIATE`);try{await e.exec(oe),await e.exec(t.sql),await e.run(`INSERT INTO schema_migrations (version, name, checksum, applied_at) VALUES (?, ?, ?, ?)`,[t.version,t.name,ce(t),n.toISOString()]);let r=await e.all(`PRAGMA foreign_key_check`);if(r.length>0)throw Error(`foreign_key_check devolvió ${r.length} filas`);await e.exec(`PRAGMA user_version = ${Math.trunc(t.version)}`),await e.exec(`COMMIT`)}catch(n){try{await e.exec(`ROLLBACK`)}catch{}throw new d(`migration_failed`,{version:t.version,name:t.name,cause:n instanceof Error?n.message:String(n)})}}var w=`bytes`,me=`snapshot:`;function he(e=globalThis.indexedDB){return e!=null}function T(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error??Error(`indexeddb_error`))})}function E(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error??Error(`indexeddb_tx_failed`)),e.onabort=()=>n(e.error??Error(`indexeddb_tx_aborted`))})}function ge(e,t,n){return new Promise((r,i)=>{let a=e.open(t,1);a.onupgradeneeded=()=>n(a.result),a.onsuccess=()=>r(a.result),a.onerror=()=>i(a.error??Error(`indexeddb_open_failed`)),a.onblocked=()=>i(Error(`indexeddb_blocked`))})}async function _e(e={}){let t=e.factory??globalThis.indexedDB;if(!he(t))throw Error(`indexeddb_unavailable`);let n=await ge(t,e.name??`cuadra-2`,e=>e.createObjectStore(w)),r=async(e,t)=>{let r=n.transaction(w,e),i=E(r);i.catch(()=>void 0);let a=await T(t(r.objectStore(w)));return await i,a};return{async get(e){let t=await r(`readonly`,t=>t.get(e));if(t!==void 0){if(t instanceof Uint8Array)return t;if(t instanceof ArrayBuffer)return new Uint8Array(t);if(t instanceof Blob)return new Uint8Array(await t.arrayBuffer());throw Error(`indexeddb_unexpected_value:${e}`)}},async put(e,t){let n=e.startsWith(`snapshot:`)?new Blob([t]):t;try{await r(`readwrite`,t=>t.put(n,e))}catch(i){if(n===t||i instanceof DOMException&&i.name===`QuotaExceededError`)throw i;await r(`readwrite`,n=>n.put(t,e))}},async delete(e){await r(`readwrite`,t=>t.delete(e))},async keys(){return(await r(`readonly`,e=>e.getAllKeys())).map(String)},async size(e){let t=await r(`readonly`,t=>t.get(e));return t instanceof Blob?t.size:t instanceof Uint8Array||t instanceof ArrayBuffer?t.byteLength:0}}}var ve=/^snapshot:[^Z]*Z:before-migrate-/;async function ye(e,t,n,r=new Date){let i=new Set(await e.keys()),a=`${me}${r.toISOString()}:${t}`,o=a;for(let e=2;i.has(o);e++)o=`${a}-${e}`;if(await e.put(o,n),ve.test(o)){let t=[...i,o].filter(e=>ve.test(e)).sort();for(let n of t.slice(0,Math.max(0,t.length-3)))await e.delete(n)}return o}function be(){return typeof navigator<`u`&&navigator.locks?navigator.locks:null}function xe(e){return typeof BroadcastChannel>`u`?null:new BroadcastChannel(e)}function Se(){return typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}function Ce(e={}){let t=e.name??`cuadra-2-db`,n=e.locks===void 0?be():e.locks;if(!n)return Promise.resolve({supported:!1,held:!1,release:()=>void 0});let r=Se(),i=e.createChannel===void 0?xe(t):e.createChannel?.(t)??null,a=!1,o=!1,s=!1,c,l=new Promise(e=>{c=e}),u=t=>e.onBlocked?.(()=>i?.postMessage({type:`release-request`,from:r}),t),d={supported:!0,get held(){return a},release(){o||(o=!0,a=!1,c(),i?.close())}};return i?.addEventListener(`message`,t=>{let n=t.data;if(n?.type===`release-denied`&&n.from!==r&&!a&&!o)return u(!0);n?.type===`release-request`&&n.from!==r&&a&&!s&&(s=!0,Promise.resolve().then(()=>e.onReleaseRequested?.()).catch(()=>void 0).then(e=>{if(e!==!1)return d.release();s=!1,i?.postMessage({type:`release-denied`,from:r})}))}),new Promise((e,r)=>{let i=async()=>{o||(a=!0,e(d),await l)};n.request(t,{ifAvailable:!0},async e=>{if(e)return i();n.request(t,i).catch(r),u(!1)}).catch(r)})}var we=`.cuadra-2`;function Te(e){return`event`in e}function Ee(e,t={}){let n=new ee,r=null,i=()=>{if(r)throw new C(r)},a=async e=>{try{return await e()}catch(e){throw re(e)}},o=(e,r)=>n.run(async()=>{i();let n=await a(e);return r&&t.afterWrite?.(),n});async function s(n){i(),await a(()=>e.exec(`BEGIN IMMEDIATE`));let r=!0,o=async e=>{if(!r)throw new C(`transaction_finished`);return a(e)},s={all:(t,n)=>o(()=>e.all(t,n)),...e.allArrays?{allArrays:(t,n)=>o(()=>e.allArrays(t,n))}:{},get:(t,n)=>o(()=>e.get(t,n)),run:(t,n)=>o(()=>e.run(t,n)),runMany:(t,n)=>o(()=>e.runMany(t,n)),...e.runSeries?{runSeries:t=>o(()=>e.runSeries(t))}:{}};try{let i=await n(s);return r=!1,await a(()=>e.exec(`COMMIT`)),t.afterWrite?.(),i}catch(t){r=!1;try{await e.exec(`ROLLBACK`)}catch{}throw t}}let c={info:e.info,get isOpen(){return r===null},all:(t,n)=>o(()=>e.all(t,n),!1),...e.allArrays?{allArrays:(t,n)=>o(()=>e.allArrays(t,n),!1)}:{},get:(t,n)=>o(()=>e.get(t,n),!1),run:(t,n)=>o(()=>e.run(t,n),!0),runMany:(t,n)=>o(()=>e.runMany(t,n),!0),...e.runSeries?{runSeries:t=>o(()=>e.runSeries(t),!0)}:{},exec:t=>o(()=>e.exec(t),!0),exportBytes:()=>o(()=>e.exportBytes(),!1),transaction(e){return n.run(()=>s(e))},...e.attachImage&&e.detachImage?{withAttachedImage(t,r,o){return n.run(async()=>{i(),await a(()=>e.attachImage(t,r));try{return await s(async t=>(await a(()=>e.exec(`PRAGMA defer_foreign_keys = ON`)),o(t)))}finally{await e.detachImage(t).catch(()=>void 0)}})}}:{},retire(e,t){return n.run(async()=>{if(!r){r=e;try{await t()}catch(t){throw t instanceof C&&t.code===`not_saved`&&e===`database_released`&&(r=null),t}}})},close(){return c.retire(`database_closed`,()=>e.close())}};return c}var De=[`database_closed`,`database_released`,`transaction_finished`,`worker_failed`,`not_saved`,`storage_unavailable`,`tauri_driver_pending`];function Oe(e){if(e.name===`DomainError`&&h(e.code))return new d(e.code,e.details);if(e.name===`DataError`&&De.includes(e.code))return new C(e.code,e.message,e.details);if(e.name===`SqlError`)return new S(e.message,e.resultCode??null);let t=Error(e.message);return t.name=e.name,t}var ke=class{#e;#t=1;#n=new Map;#r=null;#i=new Set;constructor(e){this.#e=e,e.addEventListener(`message`,e=>this.#a(e.data)),e.addEventListener(`error`,e=>{let t=e.message,n=typeof t==`string`&&t?t:`El worker de la base de datos falló`;this.#o(new C(`worker_failed`,n))})}onEvent(e){return this.#i.add(e),()=>this.#i.delete(e)}request(e,t){if(this.#r)return Promise.reject(this.#r);let n=this.#t++;return new Promise((r,i)=>{this.#n.set(n,{resolve:r,reject:i});try{this.#e.postMessage({...e,id:n},t)}catch(e){this.#n.delete(n),i(new C(`worker_failed`,e instanceof Error?e.message:String(e)))}})}terminate(){this.#o(new C(`database_closed`)),this.#e.terminate?.()}#a(e){if(Te(e)){for(let t of this.#i)t(e);return}let t=this.#n.get(e.id);t&&(this.#n.delete(e.id),e.ok?t.resolve(e.result):t.reject(Oe(e.error)))}#o(e){this.#r??=e;for(let t of this.#n.values())t.reject(e);this.#n.clear()}};async function D(e,t){let n=await e.request({op:`open`,mode:t.mode,filename:t.filename??`/cuadra.sqlite3`,...t.image===void 0?{}:{image:t.image},...t.expectBook===!0?{expectBook:!0}:{}}),r=Ee({info:n.info,all:(t,n)=>e.request({op:`all`,sql:t,...n?{params:n}:{}}),allArrays:(t,n)=>e.request({op:`allArrays`,sql:t,...n?{params:n}:{}}),get:(t,n)=>e.request({op:`get`,sql:t,...n?{params:n}:{}}),run:(t,n)=>e.request({op:`run`,sql:t,...n?{params:n}:{}}),runMany:(t,n)=>e.request({op:`runMany`,sql:t,rows:n}),runSeries:t=>e.request({op:`runSeries`,steps:t}),exec:t=>e.request({op:`exec`,sql:t}),exportBytes:()=>e.request({op:`export`}),attachImage:(t,n)=>{let r=n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n:n.slice();return e.request({op:`attachImage`,alias:t,image:r},[r.buffer])},detachImage:t=>e.request({op:`detachImage`,alias:t}),close:async()=>{try{await e.request({op:`close`})}finally{e.terminate()}}}),i=n.info.kind===`wasm-opfs`?`opfs`:`memory-idb`;return Object.assign(r,{mode:i,restored:n.restored,otherBook:n.otherBook,async flush(){r.isOpen&&await e.request({op:`flush`})},release(){return r.retire(`database_released`,async()=>{try{await e.request({op:`pause`})}catch(e){if(e instanceof C&&e.code===`not_saved`)throw e}e.terminate()})},onWorkerEvent:t=>e.onEvent(t)})}function Ae(){return new Worker(new URL(new URL(`db.worker-B9Td8v2i.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`cuadra-db`})}var je=`cuadra-2-copias`,O=`fichas`,k=`archivos`;function Me(e){let t=null;return()=>(t??=e().catch(e=>{throw t=null,e}),t)}var Ne=(e,t)=>e.createdAt===t.createdAt?e.id<t.id?1:-1:e.createdAt<t.createdAt?1:-1,Pe=/^snapshot:(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z):(.*)$/s;function Fe(e){return e.startsWith(`antes-de-restaurar`)?`restore`:e.startsWith(`otro-libro`)?`other_book`:`migration`}function Ie(e){if(e.shelf===void 0&&!he())return;let t=Me(e.shelf??Le),n=Me(e.images??(()=>_e())),r=e=>Pe.test(e);async function i(){if(e.toArchive===null)return[];let t=await n(),r=[];for(let e of(await t.keys()).filter(e=>e.startsWith(me))){let[,n,i]=Pe.exec(e)??[];n!==void 0&&i!==void 0&&r.push({id:e,createdAt:n,reason:Fe(i),bytes:await t.size(e),workspaces:null,transactions:null})}return r}return{async save(e,n){await(await t()).put(e,n)},async list(){return[...await(await t()).copies(),...await i()].sort(Ne)},async open(i){if(r(i)&&e.toArchive!==null){let t=await(await n()).get(i);if(t!==void 0)return e.toArchive(t)}else{let e=await(await t()).file(i);if(e!==void 0)return e}throw new d(`not_found`,{entity:`copy`,id:i})},async remove(e){r(e)?await(await n()).delete(e):await(await t()).remove(e)}}}async function Le(){let e=await ge(globalThis.indexedDB,je,e=>{e.createObjectStore(O,{keyPath:`id`}),e.createObjectStore(k)}),t=async(t,n)=>{let r=e.transaction([O,k],`readwrite`,{durability:`strict`}),i=E(r);try{r.objectStore(k).put(n,t.id),r.objectStore(O).put(t)}catch(e){throw r.abort(),await i.catch(()=>void 0),e}await i};return{async put(e,n){try{await t(e,n)}catch(r){if(r instanceof DOMException&&r.name===`QuotaExceededError`)throw r;await t(e,await n.arrayBuffer())}},copies:()=>T(e.transaction(O).objectStore(O).getAll()),async file(t){let n=await T(e.transaction(k).objectStore(k).get(t));return n instanceof ArrayBuffer?new Blob([n]):n},async remove(t){let n=e.transaction([O,k],`readwrite`,{durability:`strict`}),r=E(n);n.objectStore(O).delete(t),n.objectStore(k).delete(t),await r}}}var Re=[150,400,1e3,2e3],ze=e=>({get(){try{return globalThis.localStorage?.getItem(e)===`1`}catch{return!1}},set(){try{globalThis.localStorage?.setItem(e,`1`)}catch{}}});async function Be(){try{let e=await(await(await navigator.storage.getDirectory()).getDirectoryHandle(we)).getDirectoryHandle(`.opaque`);for await(let t of e.values())if((await t.getFile()).size>4096)return!0}catch{}return!1}async function A(e){return await e.get(`SELECT 1 AS n FROM workspaces LIMIT 1`)!==void 0}async function Ve(e,t,n){return await A(e)&&n.set(),t.from===0&&n.get()&&!await A(e)}async function He(){let e=Ke[`./tauri/tauriDriver.ts`];if(!j()||!e)return null;let t=await e();return(e,n)=>t.saveFileDialog(e,n)}async function Ue(){return Ge()?(await g(async()=>{let{createNativeShell:e}=await import(`./nativeShell-iZAF2viI.js`);return{createNativeShell:e}},__vite__mapDeps([0,1,2]),import.meta.url)).createNativeShell():null}async function We(){return(await Ue())?.platform===`desktop`?(await g(async()=>{let{createAgentLink:e}=await import(`./agentLink-CjbtXBIQ.js`);return{createAgentLink:e}},__vite__mapDeps([3,1,2]),import.meta.url)).createAgentLink():null}function Ge(){return j()}var Ke=Object.assign({"./tauri/tauriDriver.ts":()=>g(()=>import(`./tauriDriver-Llx5zIoZ.js`),__vite__mapDeps([4,1,2]),import.meta.url)});function j(){return typeof window<`u`&&`__TAURI_INTERNALS__`in window}async function qe(){let e=Ke[`./tauri/tauriDriver.ts`];if(!e)throw new C(`tauri_driver_pending`,`Escritorio detectado, pero el driver de Tauri está pendiente`);return(await e()).openTauriDriver()}async function Je(e){let t=e===void 0?typeof navigator<`u`?navigator.storage:void 0:e;if(!t||typeof t.persist!=`function`)return null;try{return await t.persist()}catch{return null}}async function Ye(e,t,n){try{await ye(await t(),n,await e.exportBytes())}catch{}}function Xe(e,t,n,r,i){let a=e.close.bind(e);return Object.assign(e,{storage:t,schema:n,flush:r,async close(){try{await a()}finally{i()}}})}async function Ze(e={},t={}){let n=t.openByteStore??(()=>_e()),r=t.bookMarker??ze(`cuadra-2.libro`);if((t.isTauri??j)()){let e=await qe(),t=await Qe(e,n);return Xe(e,{kind:e.info.kind,persistent:e.info.persistent,persistGranted:null,fallbackReason:null,restored:!1,otherBook:!1,lost:await Ve(e,t,r),tabLock:!1},t,async()=>void 0,()=>void 0)}let i=null,a=!1,o=await Ce({...t.locks===void 0?{}:{locks:t.locks},...t.createChannel===void 0?{}:{createChannel:t.createChannel},...e.onBlocked?{onBlocked:e.onBlocked}:{},onReleaseRequested:async()=>{try{i&&await i.release()}catch(e){if(e instanceof C&&e.code===`not_saved`)return!1}return a=!0,e.onReleaseRequested?.(),!0}});try{let s=Je(t.storage),c=()=>{let n=new ke((t.spawnWorker??Ae)());return n.onEvent(t=>{t.event===`persist_error`&&e.onPersistError?.(t.message)}),n},l=t.opfsMarker??ze(`cuadra-2.opfs`),u=l.get()||await(t.opfsHasFiles??Be)(),f=r.get(),p=u?[...t.retryDelaysMs??Re]:[],m=c(),h=null;for(;;){try{i=await D(m,{mode:`opfs`,expectBook:f}),l.set();break}catch(e){if(e instanceof d)throw m.terminate(),e;h=e instanceof Error?e.message:String(e)}let e=p.shift();if(e===void 0)break;if(m.terminate(),await new Promise(t=>setTimeout(t,e)),a)throw new C(`database_released`);m=c()}if(i!==null)h=null;else if(u)throw m.terminate(),new C(`storage_unavailable`,`No se pudo abrir el libro guardado en este navegador`,{opfs:h});else try{i=await D(m,{mode:`memory-idb`,expectBook:f})}catch(e){throw m.terminate(),e instanceof d||e instanceof C&&e.code===`storage_unavailable`?e:new C(`storage_unavailable`,`No se pudo abrir la base de datos`,{opfs:h,memory:e instanceof Error?e.message:String(e)})}let g=i;if(a)throw await g.release(),new C(`database_released`);let _=await Qe(g,n),ee=await s,v=t.lifecycle===void 0?typeof window<`u`?window:null:t.lifecycle,y=g.flush.bind(g),b=()=>{y().catch(()=>void 0)},x=()=>{(typeof document>`u`||document.visibilityState===`hidden`)&&(b(),A(g).then(e=>e?r.set():void 0,()=>void 0))};return v?.addEventListener(`visibilitychange`,x),g.mode===`memory-idb`&&v?.addEventListener(`pagehide`,b),Xe(g,{kind:g.info.kind,persistent:g.info.persistent,persistGranted:ee,fallbackReason:h,restored:g.restored,otherBook:g.otherBook,lost:await Ve(g,_,r),tabLock:o.supported},_,y,()=>{v?.removeEventListener(`visibilitychange`,x),v?.removeEventListener(`pagehide`,b),o.release()})}catch(e){throw o.release(),e}}async function Qe(e,t){try{return await de(e,{beforeMigrate:({from:n,to:r})=>Ye(e,t,`before-migrate-v${n}-to-v${r}`)})}catch(t){throw await e.close().catch(()=>void 0),t}}async function $e(e,t=Ae){let n=new ke(t()),r;try{r=await D(n,{mode:`image`,image:e})}catch(e){throw n.terminate(),e}try{return{driver:r,schemaVersion:(await de(r)).to}}catch(e){throw await r.close().catch(()=>void 0),e}}var M=null;function et(e){M=e}var tt=()=>M,nt=()=>M!==null,rt=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},it=(e=>e?rt(e):rt),at=e=>e;function ot(e,t=at){let n=b.useSyncExternalStore(e.subscribe,b.useCallback(()=>t(e.getState()),[e,t]),()=>t(e.getInitialState()));return b.useDebugValue(n),n}var st=e=>{let t=it(e),n=e=>ot(t,e);return Object.assign(n,t),n},ct=(e=>e?st(e):st),lt=e(c(),1);function ut(e,t){let n;try{n=e()}catch{return}return{getItem:e=>{let r=e=>e===null?null:JSON.parse(e,t?.reviver),i=n.getItem(e)??null;return N(i)?i.then(r):r(i)},setItem:(e,r)=>n.setItem(e,JSON.stringify(r,t?.replacer)),removeItem:e=>n.removeItem(e)}}var N=e=>typeof e?.then==`function`,dt=e=>({then(t){return t?P(t)(e):this}}),P=e=>t=>{try{let n=e(t);return N(n)?n:dt(n)}catch(e){return{then(t,n){return n?P(n)(e):this}}}},ft=(e,t)=>(n,r,i)=>{let a={storage:ut(()=>window.localStorage),partialize:e=>e,version:0,merge:(e,t)=>({...t,...e}),...t},o=!1,s=0,c=new Set,l=new Set,u=a.storage;if(!u)return e((...e)=>{console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`),n(...e)},r,i);let d=()=>{let e=a.partialize({...r()});return u.setItem(a.name,{state:e,version:a.version})},f=i.setState;i.setState=(...e)=>(f(...e),d());let p=e((...e)=>(n(...e),d()),r,i);i.getInitialState=()=>p;let m,h=()=>{if(!u)return;let e=++s;o=!1,c.forEach(e=>e(r()??p));let t=a.onRehydrateStorage?.call(a,r()??p)||void 0;return P(u.getItem.bind(u))(a.name).then(e=>{if(e){if(typeof e.version==`number`&&e.version!==a.version){if(a.migrate){let t=a.migrate(e.state,e.version);return N(t)?t.then(e=>[!0,e]):[!0,t]}console.error(`State loaded from storage couldn't be migrated since no migrate function was provided`)}else return[!1,e.state]}return[!1,void 0]}).then(t=>{if(e!==s)return;let[i,o]=t;if(m=a.merge(o,r()??p),n(m,!0),i)return d()}).then(()=>{e===s&&(t?.(r(),void 0),m=r(),o=!0,l.forEach(e=>e(m)))}).then(()=>void 0,n=>{e===s&&t?.(void 0,n)})};return i.persist={setOptions:e=>{a={...a,...e},e.storage&&(u=e.storage)},clearStorage:()=>{++s,u?.removeItem(a.name)},getOptions:()=>a,rehydrate:()=>{try{return Promise.resolve(h())}catch(e){return Promise.reject(e)}},hasHydrated:()=>o,onHydrate:e=>(c.add(e),()=>{c.delete(e)}),onFinishHydration:e=>(l.add(e),()=>{l.delete(e)})},a.skipHydration||h(),m||p},pt=/\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/g,mt=/\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/g,ht=e=>e.replace(pt,`(min-width: 0px)`).replace(mt,`(max-width: 0px)`),gt=new WeakMap;function _t(e,t){for(let n of Array.from(e)){if(`media`in n){let e=n.media,r=gt.get(n)??e.mediaText;if(r.includes(`prefers-reduced-motion`)){gt.set(n,r);let i=t?ht(r):r;e.mediaText!==i&&(e.mediaText=i)}}`cssRules`in n&&_t(n.cssRules,t)}}function F(e,t){if(e!==null)try{_t(e.cssRules,t)}catch{}}var I=null;function vt(e,t=document){for(let n of Array.from(t.styleSheets))F(n,e);I?.disconnect(),I=null,e&&typeof MutationObserver<`u`&&(I=new MutationObserver(e=>{for(let t of e.flatMap(e=>Array.from(e.addedNodes)))t instanceof HTMLStyleElement?F(t.sheet,!0):t instanceof HTMLLinkElement&&t.addEventListener(`load`,()=>F(t.sheet,!0),{once:!0})}),I.observe(t.head,{childList:!0}))}var L={textSize:`normal`,tableDensity:`auto`,accent:`cuadra`,phoneBar:`center`,lessMotion:!1,haptics:!0,hideAmounts:!1,dateStyle:`words`},yt={textSize:[`normal`,`large`,`larger`],tableDensity:[`auto`,`compact`,`roomy`],accent:[`cuadra`,`space`],phoneBar:[`center`,`pill`],lessMotion:[!0,!1],haptics:[!0,!1],hideAmounts:[!0,!1],dateStyle:[`words`,`numbers`,`iso`]};function bt(e){let t=typeof e==`object`&&e?e:{};return Object.fromEntries(Object.keys(L).map(e=>[e,yt[e].includes(t[e])?t[e]:L[e]]))}function xt(e,t=document){let{dataset:n}=t.documentElement,r=(e,t)=>{t===null?delete n[e]:n[e]=t};r(`text`,e.textSize===`normal`?null:e.textSize),r(`density`,e.tableDensity===`auto`?null:e.tableDensity),r(`accent`,e.accent===`cuadra`?null:e.accent),r(`motion`,e.lessMotion?`less`:null),i(e.haptics),f(e.dateStyle)}function St(e,t=document){let n=Number.isInteger(e)&&e>=1&&e<=8?e:1;t.documentElement.style.setProperty(`--space-tint`,`var(--tint-${n})`),t.documentElement.style.setProperty(`--space-tint-container`,`var(--tint-${n}-container)`)}var Ct={light:`#eff4ec`,dark:`#0f1511`},wt=`cuadra-theme-color`;function Tt(e){return e===`system`?null:e}function Et(e,t=document){let n=t.documentElement,r=Tt(e);r===null?n.removeAttribute(`data-theme`):n.setAttribute(`data-theme`,r);let i=t.getElementById(wt);r===null?i?.remove():(i===null&&(i=t.createElement(`meta`),i.id=wt,i.name=`theme-color`,t.head.append(i)),i.content=Ct[r])}var Dt=0;function R(){try{return globalThis.localStorage}catch{return}}var z=ct()(ft(e=>({theme:`system`,lastWorkspaceId:null,toasts:[],overlay:null,updateReady:!1,applyUpdate:null,singleKeyShortcuts:!0,setSingleKeyShortcuts:t=>e({singleKeyShortcuts:t}),railOpen:null,setRailOpen:t=>e({railOpen:t}),profiles:{},rememberProfile:(t,n)=>e(e=>JSON.stringify(e.profiles[t])===JSON.stringify(n)?e:{profiles:{...e.profiles,[t]:n}}),exportAs:`xlsx`,setExportAs:t=>e({exportAs:t}),movementsAs:`days`,setMovementsAs:t=>e({movementsAs:t}),setTheme:t=>e({theme:t}),prefs:L,setPref:(t,n)=>e(e=>({prefs:{...e.prefs,[t]:n},...t===`hideAmounts`?{peeking:!1}:{}})),peeking:!1,setPeeking:t=>e({peeking:t}),lent:!1,setLent:t=>e(e=>e.lent===t?e:t?{lent:t,toasts:[],overlay:null}:{lent:t}),accentTint:1,setAccentTint:t=>e(e=>e.accentTint===t?e:{accentTint:t}),setLastWorkspaceId:t=>e({lastWorkspaceId:t}),pushToast:t=>{Dt+=1;let n=Dt;return e(e=>({toasts:[...e.toasts.filter(e=>t.about===void 0||e.about!==t.about),{...t,id:n}]})),n},dismissToast:t=>e(e=>({toasts:e.toasts.filter(e=>e.id!==t)})),setUpdateReady:t=>e({updateReady:t!==null,applyUpdate:t}),openOverlay:t=>e({overlay:t}),closeOverlay:t=>e(e=>t===void 0||e.overlay===t?{overlay:null}:e)}),{name:`cuadra-2.ui`,version:1,partialize:e=>({theme:e.theme,lastWorkspaceId:e.lastWorkspaceId,singleKeyShortcuts:e.singleKeyShortcuts,railOpen:e.railOpen,profiles:e.profiles,exportAs:e.exportAs,movementsAs:e.movementsAs,prefs:e.prefs,accentTint:e.accentTint}),merge:(e,t)=>{let n=e??{};return{...t,...n,prefs:bt(n.prefs)}},storage:{getItem:e=>{try{let t=R()?.getItem(e);return t==null?null:JSON.parse(t)}catch{return null}},setItem:(e,t)=>{try{R()?.setItem(e,JSON.stringify(t))}catch{}},removeItem:e=>{try{R()?.removeItem(e)}catch{}}}})),Ot=({lent:e,prefs:t,peeking:n})=>e||t.hideAmounts&&!n;if(typeof document<`u`){let{theme:e,prefs:t,accentTint:n}=z.getState();Et(e),St(n),xt(t),t.lessMotion&&vt(!0),a(t.hideAmounts),z.subscribe((e,t)=>{e.theme!==t.theme&&Et(e.theme),e.accentTint!==t.accentTint&&St(e.accentTint),e.prefs!==t.prefs&&xt(e.prefs),a(Ot(e)),e.prefs.lessMotion!==t.prefs.lessMotion&&vt(e.prefs.lessMotion)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&z.getState().peeking&&z.getState().setPeeking(!1)}),window.addEventListener(`beforeprint`,()=>(0,lt.flushSync)(()=>a(z.getState().lent))),window.addEventListener(`afterprint`,()=>a(Ot(z.getState())))}var B=null;function kt(e){B=e}function At(){return B!==null}function jt(){let e=globalThis.showSaveFilePicker;return typeof e==`function`?e:void 0}async function V(e,t,n={}){if(B!==null)return await B(t,e)===null?`cancelled`:`saved`;let r=n.ask===void 0?void 0:jt();if(r!==void 0){let i=e.type.split(`;`)[0]||`application/octet-stream`,a=/\.[^.]+$/.exec(t)?.[0],o=null;try{o=await r({suggestedName:t,...a===void 0?{}:{types:[{description:n.ask??``,accept:{[i]:[a]}}]}})}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return`cancelled`}if(o!==null){let t=await o.createWritable();return await t.write(e),await t.close(),`saved`}}let i=URL.createObjectURL(e),a=document.createElement(`a`);return a.href=i,a.download=t,a.rel=`noopener`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e4),`sent`}function Mt(e,t,n=`text/plain;charset=utf-8`,r={}){return V(new Blob([e],{type:n}),t,r)}function Nt(e,t){try{return typeof navigator>`u`||typeof navigator.canShare!=`function`||typeof navigator.share!=`function`?!1:navigator.canShare({files:[new File([``],e,{type:t.split(`;`)[0]??t})]})}catch{return!1}}async function Pt(e,t,n=t){let r=new File([e],t,{type:e.type.split(`;`)[0]??e.type});try{return await navigator.share({files:[r],title:n}),`shared`}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return`cancelled`;if(e instanceof DOMException&&e.name===`NotAllowedError`)return`blocked`;throw e}}async function Ft(e){if(typeof navigator.share!=`function`)return await navigator.clipboard.writeText(e),`copied`;try{return await navigator.share({text:e}),`shared`}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return`cancelled`;throw e}}function It(...e){return e.map(e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).replace(/[^\p{L}\p{N}]+/gu,`-`).replace(/^-+|-+$/g,``)).filter(e=>e!==``).join(`-`).slice(0,80).replace(/-+$/,``)||`informe`}async function Lt(e,t){try{return await V(e,t)}catch{return z.getState().pushToast({message:`common.saveFailed`,params:{name:t},tone:`warn`}),`cancelled`}}function Rt(e){let t=URL.createObjectURL(e);return{url:t,release:()=>URL.revokeObjectURL(t)}}var zt=45e3;function Bt(e=()=>new Worker(new URL(new URL(`builder.worker-CdtSN31d.js`,import.meta.url).href,``+import.meta.url),{type:`module`})){return(t,n)=>new Promise((r,i)=>{let a=e(),o=new Map,s,c=e=>{clearTimeout(s),a.terminate(),e()},l=()=>{clearTimeout(s),s=setTimeout(()=>c(()=>i(Error(`El constructor del ejemplo no responde`))),zt)};a.addEventListener(`error`,e=>c(()=>i(Error(e.message||`El constructor del ejemplo falló`)))),a.addEventListener(`message`,({data:e})=>{switch(l(),e.type){case`progress`:n(e.progress);break;case`rows`:{let t=o.get(e.table);t===void 0?o.set(e.table,[...e.rows]):t.push(...e.rows);break}case`error`:c(()=>i(Error(e.message)));break;case`done`:for(let[t,n]of o)e.book.tables[t].rows=n;c(()=>r(e.book))}}),l(),a.postMessage(t)})}async function Vt(e,t=$e){let{driver:n,schemaVersion:r}=await t(e);try{return(await _({driver:n,locale:`es-DO`,schemaVersion:r}).backup.export({scope:`all`})).blob}finally{await n.close()}}async function Ht(e){let t=e.open??Ze,n=!1,r=()=>void Ht({...e,takeOverImmediately:!0});e.onState({status:`loading`});try{let i=await t({onBlocked:(t,n)=>{e.takeOverImmediately===!0&&!n?t():e.onState({status:`blocked`,denied:n,takeOver:()=>{e.onState({status:`loading`}),t()}})},onReleaseRequested:()=>{n=!0,e.onState({status:`released`,reopen:r})},...e.onPersistError===void 0?{}:{onPersistError:e.onPersistError}}),a=Ie({toArchive:i.info.kind===`tauri`?null:e=>Vt(e)}),o=_({driver:i,locale:`es-DO`,schemaVersion:i.schema.to,appVersion:`0.2.0-beta.1`,...a===void 0?{}:{copies:a},demoBuilder:Bt()});if(i.info.kind===`tauri`){try{kt(await He())}catch{}et(await We().catch(()=>null))}try{v(await o.settings.get(`locale`))}catch{}e.onState({status:`ready`,cuadra:o,info:{storage:i.storage,schema:i.schema,sqliteVersion:i.info.sqliteVersion}}),o.integrity.ensureSealed().catch(()=>{}),o.demo.resume().catch(()=>{})}catch(t){if(n)return;if(t instanceof C&&t.code===`database_released`){e.onState({status:`released`,reopen:r});return}e.onState({status:`error`,error:t})}}var Ut={text:`texto`,title:`titulo`,done:`compartido`},H=`/compartir`,U=`cuadra-compartido`,W=`cuadra.shared`,G=null,K=null,q=null;function Wt(e,t){try{t===null?e.sessionStorage.removeItem(W):e.sessionStorage.setItem(W,t)}catch{}}function J(e,t){if(e.length>5e5)return q=`long`,!1;let n=e.trim();return n!==``&&(G=n,Wt(t,n),!0)}function Gt(e=window,t=globalThis.caches){let n=new URL(e.location.href),{text:r,title:i,done:a}=Ut,{searchParams:o}=n;if(![r,i,a].some(e=>o.has(e))){n.hash!==`#/compartir`&&t?.delete(U).catch(()=>void 0);return}let s=o.get(a),c=(o.get(r)??``).trim()||(o.get(i)??``).trim();for(let e of[r,i,a])o.delete(e);q=s===`no`?`read`:s===`grande`?`big`:null,(J(c,e)||s===`1`||q!==null)&&(n.hash=H),e.history.replaceState(null,``,n.href)}var Y=null;function Kt(e){return Y=e,()=>{Y===e&&(Y=null)}}function qt(e){Y===null?e.location.hash=H:Y(H)}function Jt(e,t=window){(J(e,t)||q!==null)&&qt(t)}function Yt(e,t=window){K=typeof e==`string`||e===null?null:{...e,more:e.more+(K===null?0:K.more+1)},q=e===null?`read`:e===`big`?`big`:null,qt(t)}async function Xt(e=window,t=globalThis.caches){let n=()=>{let e=q;return q=null,e===null?null:{failed:e}},r=n();if(r!==null)return r;if(K!==null){let e=K;return K=null,{file:e}}try{if(t!==void 0&&await t.has(`cuadra-compartido`)){let n=await t.open(U),[r]=await n.keys(),i=r===void 0?void 0:await n.match(r);if(r!==void 0&&i!==void 0){if(r.url.endsWith(`/texto`))J(await i.text(),e);else{let e=i.headers.get(`content-type`)??``,n=new File([await i.blob()],decodeURIComponent(i.headers.get(`x-nombre`)??``),{type:e});return await t.delete(U),{file:{file:n,more:Number(i.headers.get(`x-mas`)??0)}}}}await t.delete(U)}}catch{return{failed:`read`}}let i=n();if(i!==null)return i;let a=X(e);return a===null?null:{text:a}}var Zt=e=>e.type.startsWith(`image/`)||(e.type===``||e.type===`application/octet-stream`)&&/\.(jpe?g|png|webp|heic|heif|avif|gif|bmp)$/i.test(e.name??``);function Qt(e,t){return e===null?/\.(json|cuadra|zip)$/i.test(t.name)?`/respaldo`:`/`:`/e/${e}/${Zt(t)?`nuevo`:`importar`}`}function $t(e){let t=e.split(/\r?\n/).filter(e=>e.trim()!==``);return t.length>1&&t.every(e=>e.includes(`	`))?!0:t.length>2&&t.filter(e=>/\d/.test(e)).length*2>t.length}function X(e=window){if(G!==null)return G;try{return e.sessionStorage.getItem(W)}catch{return null}}function en(e=window){J((X(e)??``).slice(0,u),e)}function tn(e=window){G=null,Wt(e,null)}function nn(e){return e.locked?`exit`:e.popover?`popover`:e.dialog?`cancel`:e.canGoBack?`history`:`exit`}function rn(){let e=[...document.querySelectorAll(`dialog:modal`)];return e.find(e=>e===document.activeElement?.closest(`dialog:modal`))??e.at(-1)??null}function an(e,t){let n=rn(),r=[...document.querySelectorAll(`[popover]:not([popover="manual"]):popover-open`)].at(-1);switch(nn({locked:document.documentElement.dataset.locked===`true`,dialog:n!==null,popover:r!==void 0,canGoBack:t})){case`popover`:r?.hidePopover();return;case`cancel`:n?.dispatchEvent(new Event(`cancel`,{cancelable:!0}))===!0&&n.close();return;case`history`:history.back();return;case`exit`:e.exit()}}function on(e){let t=matchMedia(`(prefers-color-scheme: dark)`),n=()=>{let n=document.documentElement.getAttribute(`data-theme`),r=n===`light`||n===`dark`?n:null,i=r===null?t.matches:r===`dark`;e.setTheme({choice:r,dark:i,color:Ct[i?`dark`:`light`]}).catch(()=>void 0)};new MutationObserver(n).observe(document.documentElement,{attributeFilter:[`data-theme`]}),t.addEventListener(`change`,n),n()}async function sn(){let e=await Ue();e!==null&&(document.documentElement.dataset.native=e.platform,on(e),e.print!==null&&(window.print=e.print),r(e.haptic),e.onSharedText(e=>Jt(e)),e.onSharedFile(e=>Yt(e instanceof File?{file:e,more:0}:e)),await e.onBack(t=>an(e,t)))}async function cn(){if(Ge()||!(`serviceWorker`in navigator))return;let{registerSW:e}=await g(async()=>{let{registerSW:e}=await import(`./virtual_pwa-register-B7mO8a2_.js`);return{registerSW:e}},__vite__mapDeps([5,1,2]),import.meta.url),t=e({onNeedRefresh:()=>z.getState().setUpdateReady(()=>void t(!0)),onRegisteredSW:(e,t)=>{t!==void 0&&ln(t)}})}async function ln(e){let t=new URL(`../`,e.scope).href;if(t===e.scope)return;let n=(await navigator.serviceWorker.getRegistrations()).find(e=>e.scope===t);n!==void 0&&(await un(e),n.active?.postMessage({type:`CUADRA_APP_READY`}),await n.update().catch(()=>void 0))}function un(e){if(e.active!==null)return Promise.resolve();let t=e.installing??e.waiting;return new Promise(e=>{t?.addEventListener(`statechange`,()=>{t.state===`activated`&&e()})})}var Z=null;function dn(){return Z??=g(()=>import(`./App-CrfVPev9.js`).then(e=>e.t),__vite__mapDeps([6,2,7,8,9,1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59]),import.meta.url).catch(e=>{throw Z=null,e}),Z}function fn(){dn().then(e=>e.prefetchInitialRoute(window.location.hash)).catch(()=>{})}var Q=l(),pn=(0,b.lazy)(async()=>({default:(await dn()).App}));function mn({state:e}){switch(e.status){case`loading`:return(0,Q.jsx)(n,{});case`blocked`:return(0,Q.jsx)(hn,{kind:e.denied?`tabLockDenied`:`tabLock`,onAction:e.takeOver});case`released`:return(0,Q.jsx)(hn,{kind:`released`,onAction:e.reopen});case`error`:return(0,Q.jsx)(gn,{error:e.error});case`ready`:return(0,Q.jsx)(b.Suspense,{fallback:(0,Q.jsx)(n,{}),children:(0,Q.jsx)(pn,{cuadra:e.cuadra,info:e.info})})}}function hn({kind:e,onAction:n}){let r=y(`common`);return(0,Q.jsxs)(`main`,{className:`shell-center`,children:[(0,Q.jsx)(`h1`,{className:`shell-title`,children:r(`${e}.title`)}),(0,Q.jsx)(`p`,{className:`shell-lede`,children:r(`${e}.body`)}),(0,Q.jsx)(t,{variant:`primary`,onClick:n,children:r(`${e}.action`)}),(0,Q.jsx)(_n,{})]})}function gn({error:e}){let n=y(),r=z(e=>e.updateReady),i=p(e)?n(`errors.${e.code}`):e instanceof Error?e.message:String(e),a=e?.code===`storage_unavailable`;return(0,Q.jsxs)(`main`,{className:`shell-center`,children:[(0,Q.jsx)(`h1`,{className:`shell-title`,children:n(`common.bootError.title`)}),(0,Q.jsx)(`p`,{className:`shell-lede`,children:n(a?`common.bootError.storage`:`common.bootError.body`)}),(0,Q.jsxs)(`details`,{className:`shell-details`,children:[(0,Q.jsx)(`summary`,{children:n(`common.bootError.details`)}),(0,Q.jsx)(`p`,{children:i})]}),(0,Q.jsx)(_n,{}),(0,Q.jsx)(t,{variant:r?`secondary`:`primary`,onClick:()=>location.reload(),children:n(`common.bootError.retry`)})]})}function _n(){let e=y(`common`),n=z(e=>e.applyUpdate);return n===null?null:(0,Q.jsxs)(`div`,{className:`shell-update`,role:`status`,children:[(0,Q.jsx)(`p`,{className:`shell-lede`,children:e(`update.available`)}),(0,Q.jsx)(t,{variant:`primary`,onClick:n,children:e(`update.action`)})]})}Gt();var vn=5e3,yn=15e3,bn=!1;function $(){bn||(bn=!0,cn())}var xn=document.getElementById(`root`);if(xn===null)throw Error(`Falta #root en index.html`);var Sn=(0,x.createRoot)(xn),Cn=Promise.all([...document.querySelectorAll(`link[rel="stylesheet"]`)].filter(e=>e.sheet===null).map(e=>new Promise(t=>{e.addEventListener(`load`,t),e.addEventListener(`error`,t),setTimeout(t,yn)})));function wn(e){Cn.then(()=>Sn.render((0,Q.jsx)(b.StrictMode,{children:(0,Q.jsx)(mn,{state:e})}))),e.status===`error`&&console.error(`[cuadra] no se pudo abrir el libro`,e.error),e.status===`ready`?setTimeout($,vn):e.status!==`loading`&&$()}setTimeout($,yn),sn(),Ht({onState:wn,onPersistError:()=>z.getState().pushToast({message:`common.storage.persistError`})}),fn();export{tt as C,S as E,ct as S,Ee as T,Pt as _,$t as a,ut as b,Qt as c,It as d,At as f,Mt as g,Lt as h,Zt as i,en as l,V as m,tn as n,X as o,Rt as p,Xt as r,Kt as s,H as t,Nt as u,Ft as v,nt as w,ft as x,z as y};
//# sourceMappingURL=index-B5WITQhs.js.map