//#region imports
import { BehaviorSubject } from 'rxjs';
import { Taon } from 'taon/src';
import { ChangeDetectionStrategy, Component, Input, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Translation, TranslateDirective } from '@taon-dev/i18n/src';
import { TaonDocsPageComponent, DocsHeading } from 'taon/src';

//#endregion

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'app-my-docs-page-migrations-md',
  templateUrl: './migrations.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class IsomorphicLibV21AiDocsTaonBuildingBlocksMigrationsMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "Database schema change\n        ↓\nCreate migration\n        ↓\nImplement up() and down() using explicit SQL\n        ↓\nReview and enable\n        ↓\nCollect ordered SQL statements\n        ↓\nExecute against the target database\n        ├── Node.js backend\n        ├── WebSQL browser backend\n        └── Cloudflare Workers / D1\n",
// @taonSkipNextLineCut
codeblock0Html: "Database schema change\n        ↓\nCreate migration\n        ↓\nImplement up() and down() using explicit SQL\n        ↓\nReview and enable\n        ↓\nCollect ordered SQL statements\n        ↓\nExecute against the target database\n        ├── Node.js backend\n        ├── WebSQL browser backend\n        └── Cloudflare Workers / D1\n",
// @taonSkipNextLineCut
codeblock1: "taon migration\n",
// @taonSkipNextLineCut
codeblock1Html: "taon migration\n",
// @taonSkipNextLineCut
codeblock2: "taon m\n",
// @taonSkipNextLineCut
codeblock2Html: "taon m\n",
// @taonSkipNextLineCut
codeblock3: "taon migration:create my-new-migration\n",
// @taonSkipNextLineCut
codeblock3Html: "taon migration:create my-new-migration\n",
// @taonSkipNextLineCut
codeblock4: "taon mc my-new-migration\n",
// @taonSkipNextLineCut
codeblock4Html: "taon mc my-new-migration\n",
// @taonSkipNextLineCut
codeblock5: "src/lib/migrations/\n",
// @taonSkipNextLineCut
codeblock5Html: "src/lib/migrations/\n",
// @taonSkipNextLineCut
codeblock6: "src/\n└── lib/\n    └── migrations/\n        ├── MainContext_1735315075962_firstMigration.ts\n        ├── AdminContext_1735315075962_firstMigration.ts\n        └── ReportingContext_1735315075962_firstMigration.ts\n",
// @taonSkipNextLineCut
codeblock6Html: "src/\n└── lib/\n    └── migrations/\n        ├── MainContext_1735315075962_firstMigration.ts\n        ├── AdminContext_1735315075962_firstMigration.ts\n        └── ReportingContext_1735315075962_firstMigration.ts\n",
// @taonSkipNextLineCut
codeblock7: "isReadyToRun(): boolean {\n  return false;\n}\n",
// @taonSkipNextLineCut
codeblock7Html: "isReadyToRun(): <span class=\"hljs-built_in\">boolean</span> {\n  <span class=\"hljs-keyword\">return</span> <span class=\"hljs-literal\">false</span>;\n}\n",
// @taonSkipNextLineCut
codeblock8: "isReadyToRun()",
// @taonSkipNextLineCut
codeblock9: "TaonBaseMigration",
// @taonSkipNextLineCut
codeblock10: "up()",
// @taonSkipNextLineCut
codeblock11: "down()",
// @taonSkipNextLineCut
codeblock12: "Pick<QueryRunner, 'query'>",
// @taonSkipNextLineCut
codeblock13: "queryRunner.query()",
// @taonSkipNextLineCut
codeblock14: "queryRunner.query()",
// @taonSkipNextLineCut
codeblock15: "hasTable()",
// @taonSkipNextLineCut
codeblock16: "hasColumn()",
// @taonSkipNextLineCut
codeblock17: "createTable()",
// @taonSkipNextLineCut
codeblock18: "addColumn()",
// @taonSkipNextLineCut
codeblock19: "dropColumn()",
// @taonSkipNextLineCut
codeblock20: "queryRunner.query()",
// @taonSkipNextLineCut
codeblock21: "ClassHelpers.getName()",
// @taonSkipNextLineCut
codeblock22: "up()",
// @taonSkipNextLineCut
codeblock23: "down()",
// @taonSkipNextLineCut
codeblock24: "@TaonMigration({\n  className: 'MainContext_1735315075962_firstMigration',\n})\nexport class MainContext_1735315075962_firstMigration\n  extends TaonBaseMigration {\n\n  // Remove this method after implementing and reviewing the migration.\n  public isReadyToRun(): boolean {\n    return false;\n  }\n\n  async up(queryRunner: Pick<QueryRunner, 'query'>): Promise<void> {\n    await queryRunner.query(`\n      ALTER TABLE \"users\" ADD COLUMN \"displayName\" TEXT;\n    `);\n\n    await queryRunner.query(`\n      CREATE INDEX IF NOT EXISTS \"idx_users_displayName\"\n      ON \"users\" (\"displayName\");\n    `);\n  }\n\n  async down(queryRunner: Pick<QueryRunner, 'query'>): Promise<void> {\n    await queryRunner.query(`\n      DROP INDEX IF EXISTS \"idx_users_displayName\";\n    `);\n\n    await queryRunner.query(`\n      ALTER TABLE \"users\" DROP COLUMN \"displayName\";\n    `);\n  }\n}\n",
// @taonSkipNextLineCut
codeblock24Html: "<span class=\"hljs-meta\">@TaonMigration</span>({\n  <span class=\"hljs-attr\">className</span>: <span class=\"hljs-string\">&#x27;MainContext_1735315075962_firstMigration&#x27;</span>,\n})\n<span class=\"hljs-keyword\">export</span> <span class=\"hljs-class\"><span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">MainContext_1735315075962_firstMigration</span>\n  <span class=\"hljs-keyword\">extends</span> <span class=\"hljs-title\">TaonBaseMigration</span> </span>{\n\n  <span class=\"hljs-comment\">// Remove this method after implementing and reviewing the migration.</span>\n  <span class=\"hljs-keyword\">public</span> isReadyToRun(): <span class=\"hljs-built_in\">boolean</span> {\n    <span class=\"hljs-keyword\">return</span> <span class=\"hljs-literal\">false</span>;\n  }\n\n  <span class=\"hljs-keyword\">async</span> up(queryRunner: Pick&lt;QueryRunner, <span class=\"hljs-string\">&#x27;query&#x27;</span>&gt;): <span class=\"hljs-built_in\">Promise</span>&lt;<span class=\"hljs-built_in\">void</span>&gt; {\n    <span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n      ALTER TABLE &quot;users&quot; ADD COLUMN &quot;displayName&quot; TEXT;\n    `</span>);\n\n    <span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n      CREATE INDEX IF NOT EXISTS &quot;idx_users_displayName&quot;\n      ON &quot;users&quot; (&quot;displayName&quot;);\n    `</span>);\n  }\n\n  <span class=\"hljs-keyword\">async</span> down(queryRunner: Pick&lt;QueryRunner, <span class=\"hljs-string\">&#x27;query&#x27;</span>&gt;): <span class=\"hljs-built_in\">Promise</span>&lt;<span class=\"hljs-built_in\">void</span>&gt; {\n    <span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n      DROP INDEX IF EXISTS &quot;idx_users_displayName&quot;;\n    `</span>);\n\n    <span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n      ALTER TABLE &quot;users&quot; DROP COLUMN &quot;displayName&quot;;\n    `</span>);\n  }\n}\n",
// @taonSkipNextLineCut
codeblock25: "ClassHelpers.getName()",
// @taonSkipNextLineCut
codeblock26: "import { ClassHelpers } from 'taon/src';\n\nconst className = ClassHelpers.getName(UserEntity);\n// An existing instance is also supported:\n// ClassHelpers.getName(userEntityInstance);\n",
// @taonSkipNextLineCut
codeblock26Html: "<span class=\"hljs-keyword\">import</span> { ClassHelpers } <span class=\"hljs-keyword\">from</span> <span class=\"hljs-string\">&#x27;taon/src&#x27;</span>;\n\n<span class=\"hljs-keyword\">const</span> className = ClassHelpers.getName(UserEntity);\n<span class=\"hljs-comment\">// An existing instance is also supported:</span>\n<span class=\"hljs-comment\">// ClassHelpers.getName(userEntityInstance);</span>\n",
// @taonSkipNextLineCut
codeblock27: "async up(queryRunner: Pick<QueryRunner, 'query'>): Promise<void> {\n  const tableName = ClassHelpers.getName(UserEntity);\n\n  await queryRunner.query(`\n    ALTER TABLE \"${tableName}\" ADD COLUMN \"avatar\" TEXT;\n  `);\n}\n\nasync down(queryRunner: Pick<QueryRunner, 'query'>): Promise<void> {\n  const tableName = ClassHelpers.getName(UserEntity);\n\n  await queryRunner.query(`\n    ALTER TABLE \"${tableName}\" DROP COLUMN \"avatar\";\n  `);\n}\n",
// @taonSkipNextLineCut
codeblock27Html: "<span class=\"hljs-keyword\">async</span> up(queryRunner: Pick&lt;QueryRunner, <span class=\"hljs-string\">&#x27;query&#x27;</span>&gt;): <span class=\"hljs-built_in\">Promise</span>&lt;<span class=\"hljs-built_in\">void</span>&gt; {\n  <span class=\"hljs-keyword\">const</span> tableName = ClassHelpers.getName(UserEntity);\n\n  <span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n    ALTER TABLE &quot;<span class=\"hljs-subst\">${tableName}</span>&quot; ADD COLUMN &quot;avatar&quot; TEXT;\n  `</span>);\n}\n\n<span class=\"hljs-keyword\">async</span> down(queryRunner: Pick&lt;QueryRunner, <span class=\"hljs-string\">&#x27;query&#x27;</span>&gt;): <span class=\"hljs-built_in\">Promise</span>&lt;<span class=\"hljs-built_in\">void</span>&gt; {\n  <span class=\"hljs-keyword\">const</span> tableName = ClassHelpers.getName(UserEntity);\n\n  <span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n    ALTER TABLE &quot;<span class=\"hljs-subst\">${tableName}</span>&quot; DROP COLUMN &quot;avatar&quot;;\n  `</span>);\n}\n",
// @taonSkipNextLineCut
codeblock28: "UserEntity",
// @taonSkipNextLineCut
codeblock29: "WHERE",
// @taonSkipNextLineCut
codeblock30: "CASE WHEN",
// @taonSkipNextLineCut
codeblock31: "EXISTS",
// @taonSkipNextLineCut
codeblock32: "NOT EXISTS",
// @taonSkipNextLineCut
codeblock33: "ON CONFLICT",
// @taonSkipNextLineCut
codeblock34: "await queryRunner.query(`\n  UPDATE \"users\"\n  SET \"displayName\" = 'Anonymous'\n  WHERE \"displayName\" IS NULL;\n`);\n",
// @taonSkipNextLineCut
codeblock34Html: "<span class=\"hljs-keyword\">await</span> queryRunner.query(<span class=\"hljs-string\">`\n  UPDATE &quot;users&quot;\n  SET &quot;displayName&quot; = &#x27;Anonymous&#x27;\n  WHERE &quot;displayName&quot; IS NULL;\n`</span>);\n",
// @taonSkipNextLineCut
codeblock35: "CREATE TABLE IF NOT EXISTS",
// @taonSkipNextLineCut
codeblock36: "CREATE INDEX IF NOT EXISTS",
// @taonSkipNextLineCut
codeblock37: "DROP TABLE IF EXISTS",
// @taonSkipNextLineCut
codeblock38: "DROP INDEX IF EXISTS",
// @taonSkipNextLineCut
codeblock39: "ALTER TABLE ADD COLUMN IF NOT EXISTS",
// @taonSkipNextLineCut
codeblock40: "ALTER TABLE DROP COLUMN IF EXISTS",
// @taonSkipNextLineCut
codeblock41: "down()",
// @taonSkipNextLineCut
codeblock42: "taon release",
// @taonSkipNextLineCut
codeblock43: "taon migration:run\n",
// @taonSkipNextLineCut
codeblock43Html: "taon migration:run\n",
// @taonSkipNextLineCut
codeblock44: "taon mr\n",
// @taonSkipNextLineCut
codeblock44Html: "taon mr\n",
// @taonSkipNextLineCut
codeblock45: "MainContext_1735315075962_firstMigration\n",
// @taonSkipNextLineCut
codeblock45Html: "MainContext_1735315075962_firstMigration\n",
// @taonSkipNextLineCut
codeblock46: "taon migration:revert 1735315075962\n",
// @taonSkipNextLineCut
codeblock46Html: "taon migration:revert 1735315075962\n",
// @taonSkipNextLineCut
codeblock47: "down()",
// @taonSkipNextLineCut
codeblock48: "DBRecreateMode",
// @taonSkipNextLineCut
codeblock49: "export enum DBRecreateMode {\n  DROP_DB__RUN_MIGRATIONS = 'DROP_DB__RUN_MIGRATIONS',\n  PRESERVE_DATA__RUN_MIGRATIONS = 'PRESERVE_DATA__RUN_MIGRATIONS',\n}\n",
// @taonSkipNextLineCut
codeblock49Html: "<span class=\"hljs-keyword\">export</span> <span class=\"hljs-built_in\">enum</span> DBRecreateMode {\n  DROP_DB__RUN_MIGRATIONS = <span class=\"hljs-string\">&#x27;DROP_DB__RUN_MIGRATIONS&#x27;</span>,\n  PRESERVE_DATA__RUN_MIGRATIONS = <span class=\"hljs-string\">&#x27;PRESERVE_DATA__RUN_MIGRATIONS&#x27;</span>,\n}\n",
// @taonSkipNextLineCut
codeblock50: "taon/src",
// @taonSkipNextLineCut
codeblock51: "DROP_DB__RUN_MIGRATIONS",
// @taonSkipNextLineCut
codeblock52: "PRESERVE_DATA__RUN_MIGRATIONS",
// @taonSkipNextLineCut
codeblock53: "DROP_DB__RUN_MIGRATIONS",
// @taonSkipNextLineCut
codeblock54: "PRESERVE_DATA__RUN_MIGRATIONS",
// @taonSkipNextLineCut
codeblock55: "                  COMPANY CONTAINER\n                         │\n             ┌───────────┴───────────┐\n             │                       │\n             ▼                       ▼\n       AUTH APP-LIB             CUSTOMER APP-LIB\n             │                       │\n       Auth Entities           Customer Entities\n       Auth Repositories       Customer Repositories\n       Auth Migrations         Customer Migrations\n             │                       │\n             └───────────┬───────────┘\n                         │\n                         ▼\n                  MAIN APPLICATION\n                         │\n                         ▼\n                  TAON CONTEXTS\n                         │\n                         ▼\n                    DATABASES\n",
// @taonSkipNextLineCut
codeblock55Html: "                  COMPANY CONTAINER\n                         │\n             ┌───────────┴───────────┐\n             │                       │\n             ▼                       ▼\n       AUTH APP-LIB             CUSTOMER APP-LIB\n             │                       │\n       Auth Entities           Customer Entities\n       Auth Repositories       Customer Repositories\n       Auth Migrations         Customer Migrations\n             │                       │\n             └───────────┬───────────┘\n                         │\n                         ▼\n                  MAIN APPLICATION\n                         │\n                         ▼\n                  TAON CONTEXTS\n                         │\n                         ▼\n                    DATABASES\n",
// @taonSkipNextLineCut
codeblock56: "DROP_DB__RUN_MIGRATIONS",
// @taonSkipNextLineCut
codeblock57: "@taon-dev/sudo",
// @taonSkipNextLineCut
codeblock58: "down()",
// @taonSkipNextLineCut
codeblock59: "                  DEVELOPMENT DATABASE\n                           │\n                           ▼\n                  EXPORT DATA SNAPSHOT\n                           │\n                           ▼\n                    MODIFY ENTITIES\n                           │\n                           ▼\n                  RECREATE DATABASE\n                           │\n                           ▼\n                  RESTORE DATA SNAPSHOT\n                           │\n                           ▼\n                   CONTINUE DEVELOPMENT\n",
// @taonSkipNextLineCut
codeblock59Html: "                  DEVELOPMENT DATABASE\n                           │\n                           ▼\n                  EXPORT DATA SNAPSHOT\n                           │\n                           ▼\n                    MODIFY ENTITIES\n                           │\n                           ▼\n                  RECREATE DATABASE\n                           │\n                           ▼\n                  RESTORE DATA SNAPSHOT\n                           │\n                           ▼\n                   CONTINUE DEVELOPMENT\n",
// @taonSkipNextLineCut
codeblock60: "taon migration",
// @taonSkipNextLineCut
codeblock61: "taon m",
// @taonSkipNextLineCut
codeblock62: "taon migration:create",
// @taonSkipNextLineCut
codeblock63: "taon mc",
// @taonSkipNextLineCut
codeblock64: "taon migration:run",
// @taonSkipNextLineCut
codeblock65: "taon mr",
// @taonSkipNextLineCut
codeblock66: "taon migration:revert <timestamp>",
// @taonSkipNextLineCut
codeblock67: "taon migration:create my-new-migration\ntaon mc my-new-migration\n",
// @taonSkipNextLineCut
codeblock67Html: "taon migration:create my-new-migration\ntaon mc my-new-migration\n",
// @taonSkipNextLineCut
codeblock68: "taon migration:run\ntaon mr\n",
// @taonSkipNextLineCut
codeblock68Html: "taon migration:run\ntaon mr\n",
// @taonSkipNextLineCut
codeblock69: "taon migration:revert 1794523651172\n",
// @taonSkipNextLineCut
codeblock69Html: "taon migration:revert 1794523651172\n",
// @taonSkipNextLineCut
codeblock70: "taon migration\ntaon m\n",
// @taonSkipNextLineCut
codeblock70Html: "taon migration\ntaon m\n",
// @taonSkipNextLineCut
codeblock71: "isReadyToRun()",
// @taonSkipNextLineCut
codeblock72: "false",
// @taonSkipNextLineCut
codeblock73: "up()",
// @taonSkipNextLineCut
codeblock74: "down()",
// @taonSkipNextLineCut
codeblock75: "up()",
// @taonSkipNextLineCut
codeblock76: "down()"
  };

  headings: DocsHeading[] = [
  {
    "id": "taon-migrations",
    "title": "Taon Migrations",
    "level": 1
  },
  {
    "id": "1-migration-workflow",
    "title": "1. Migration Workflow",
    "level": 2
  },
  {
    "id": "2-interactive-migration-menu",
    "title": "2. Interactive Migration Menu",
    "level": 2
  },
  {
    "id": "3-creating-migrations",
    "title": "3. Creating Migrations",
    "level": 2
  },
  {
    "id": "example-generated-structure",
    "title": "Example Generated Structure",
    "level": 3
  },
  {
    "id": "migration-safety",
    "title": "Migration Safety",
    "level": 3
  },
  {
    "id": "4-writing-migrations",
    "title": "4. Writing Migrations",
    "level": 2
  },
  {
    "id": "why-explicit-sql-is-mandatory",
    "title": "Why explicit SQL is mandatory",
    "level": 3
  },
  {
    "id": "mandatory-rules-for-developers-and-ai-coding-agents",
    "title": "Mandatory rules for developers and AI coding agents",
    "level": 3
  },
  {
    "id": "example-migration",
    "title": "Example migration",
    "level": 3
  },
  {
    "id": "resolving-class-names-with-classhelpers",
    "title": "Resolving class names with ClassHelpers",
    "level": 3
  },
  {
    "id": "sql-conditions-are-allowed",
    "title": "SQL conditions are allowed",
    "level": 3
  },
  {
    "id": "idempotency-and-sqlite-limitations",
    "title": "Idempotency and SQLite limitations",
    "level": 3
  },
  {
    "id": "transactions-and-execution-safety",
    "title": "Transactions and execution safety",
    "level": 3
  },
  {
    "id": "5-running-migrations",
    "title": "5. Running Migrations",
    "level": 2
  },
  {
    "id": "6-reverting-migrations",
    "title": "6. Reverting Migrations",
    "level": 2
  },
  {
    "id": "7-database-recreation-modes",
    "title": "7. Database Recreation Modes",
    "level": 2
  },
  {
    "id": "available-modes",
    "title": "Available Modes",
    "level": 3
  },
  {
    "id": "behavior-comparison",
    "title": "Behavior Comparison",
    "level": 3
  },
  {
    "id": "development-mode-recreate-database",
    "title": "Development Mode — Recreate Database",
    "level": 3
  },
  {
    "id": "persistent-mode-preserve-data",
    "title": "Persistent Mode — Preserve Data",
    "level": 3
  },
  {
    "id": "8-sharing-migrations-between-projects",
    "title": "8. Sharing Migrations Between Projects",
    "level": 2
  },
  {
    "id": "9-raw-migrations-and-database-snapshots",
    "title": "9. Raw Migrations and Database Snapshots",
    "level": 2
  },
  {
    "id": "schema-migrations-vs-raw-data-snapshots",
    "title": "Schema Migrations vs. Raw Data Snapshots",
    "level": 3
  },
  {
    "id": "example-development-workflow",
    "title": "Example Development Workflow",
    "level": 3
  },
  {
    "id": "10-cli-command-reference",
    "title": "10. CLI Command Reference",
    "level": 2
  },
  {
    "id": "create",
    "title": "Create",
    "level": 3
  },
  {
    "id": "run",
    "title": "Run",
    "level": 3
  },
  {
    "id": "revert",
    "title": "Revert",
    "level": 3
  },
  {
    "id": "interactive-menu",
    "title": "Interactive Menu",
    "level": 3
  },
  {
    "id": "11-recommended-practices",
    "title": "11. Recommended Practices",
    "level": 2
  },
  {
    "id": "summary",
    "title": "Summary",
    "level": 2
  }
];

}

    