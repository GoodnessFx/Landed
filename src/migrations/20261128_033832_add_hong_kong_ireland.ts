import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_receive_accounts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`region\` text NOT NULL,
  	\`currency\` text NOT NULL,
  	\`beneficiary_name\` text NOT NULL,
  	\`bank_name\` text NOT NULL,
  	\`bank_address\` text NOT NULL,
  	\`account_number\` text,
  	\`bank_code\` text,
  	\`branch_code\` text,
  	\`iban\` text,
  	\`routing_number\` text,
  	\`sort_code\` text,
  	\`swift_bic\` text,
  	\`account_type\` text,
  	\`instructions\` text,
  	\`enabled\` integer DEFAULT false NOT NULL,
  	\`sort_order\` numeric DEFAULT 0 NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`INSERT INTO \`__new_receive_accounts\`("id", "region", "currency", "beneficiary_name", "bank_name", "bank_address", "account_number", "bank_code", "branch_code", "iban", "routing_number", "sort_code", "swift_bic", "account_type", "instructions", "enabled", "sort_order", "updated_at", "created_at") SELECT "id", "region", "currency", "beneficiary_name", "bank_name", "bank_address", "account_number", NULL, NULL, "iban", "routing_number", "sort_code", "swift_bic", "account_type", "instructions", "enabled", "sort_order", "updated_at", "created_at" FROM \`receive_accounts\`;`)
  await db.run(sql`DROP TABLE \`receive_accounts\`;`)
  await db.run(sql`ALTER TABLE \`__new_receive_accounts\` RENAME TO \`receive_accounts\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE UNIQUE INDEX \`receive_accounts_region_idx\` ON \`receive_accounts\` (\`region\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_updated_at_idx\` ON \`receive_accounts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_created_at_idx\` ON \`receive_accounts\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`__new__receive_accounts_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_region\` text NOT NULL,
  	\`version_currency\` text NOT NULL,
  	\`version_beneficiary_name\` text NOT NULL,
  	\`version_bank_name\` text NOT NULL,
  	\`version_bank_address\` text NOT NULL,
  	\`version_account_number\` text,
  	\`version_bank_code\` text,
  	\`version_branch_code\` text,
  	\`version_iban\` text,
  	\`version_routing_number\` text,
  	\`version_sort_code\` text,
  	\`version_swift_bic\` text,
  	\`version_account_type\` text,
  	\`version_instructions\` text,
  	\`version_enabled\` integer DEFAULT false NOT NULL,
  	\`version_sort_order\` numeric DEFAULT 0 NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`receive_accounts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__receive_accounts_v\`("id", "parent_id", "version_region", "version_currency", "version_beneficiary_name", "version_bank_name", "version_bank_address", "version_account_number", "version_bank_code", "version_branch_code", "version_iban", "version_routing_number", "version_sort_code", "version_swift_bic", "version_account_type", "version_instructions", "version_enabled", "version_sort_order", "version_updated_at", "version_created_at", "created_at", "updated_at") SELECT "id", "parent_id", "version_region", "version_currency", "version_beneficiary_name", "version_bank_name", "version_bank_address", "version_account_number", NULL, NULL, "version_iban", "version_routing_number", "version_sort_code", "version_swift_bic", "version_account_type", "version_instructions", "version_enabled", "version_sort_order", "version_updated_at", "version_created_at", "created_at", "updated_at" FROM \`_receive_accounts_v\`;`)
  await db.run(sql`DROP TABLE \`_receive_accounts_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__receive_accounts_v\` RENAME TO \`_receive_accounts_v\`;`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_parent_idx\` ON \`_receive_accounts_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_region_idx\` ON \`_receive_accounts_v\` (\`version_region\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_updated_at_idx\` ON \`_receive_accounts_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_created_at_idx\` ON \`_receive_accounts_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_created_at_idx\` ON \`_receive_accounts_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_updated_at_idx\` ON \`_receive_accounts_v\` (\`updated_at\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_receive_accounts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`region\` text NOT NULL,
  	\`currency\` text NOT NULL,
  	\`beneficiary_name\` text NOT NULL,
  	\`bank_name\` text NOT NULL,
  	\`bank_address\` text NOT NULL,
  	\`account_number\` text NOT NULL,
  	\`iban\` text,
  	\`routing_number\` text,
  	\`sort_code\` text,
  	\`swift_bic\` text,
  	\`account_type\` text,
  	\`instructions\` text,
  	\`enabled\` integer DEFAULT false NOT NULL,
  	\`sort_order\` numeric DEFAULT 0 NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`INSERT INTO \`__new_receive_accounts\`("id", "region", "currency", "beneficiary_name", "bank_name", "bank_address", "account_number", "iban", "routing_number", "sort_code", "swift_bic", "account_type", "instructions", "enabled", "sort_order", "updated_at", "created_at") SELECT "id", "region", "currency", "beneficiary_name", "bank_name", "bank_address", "account_number", "iban", "routing_number", "sort_code", "swift_bic", "account_type", "instructions", "enabled", "sort_order", "updated_at", "created_at" FROM \`receive_accounts\`;`)
  await db.run(sql`DROP TABLE \`receive_accounts\`;`)
  await db.run(sql`ALTER TABLE \`__new_receive_accounts\` RENAME TO \`receive_accounts\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE UNIQUE INDEX \`receive_accounts_region_idx\` ON \`receive_accounts\` (\`region\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_updated_at_idx\` ON \`receive_accounts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_created_at_idx\` ON \`receive_accounts\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`__new__receive_accounts_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_region\` text NOT NULL,
  	\`version_currency\` text NOT NULL,
  	\`version_beneficiary_name\` text NOT NULL,
  	\`version_bank_name\` text NOT NULL,
  	\`version_bank_address\` text NOT NULL,
  	\`version_account_number\` text NOT NULL,
  	\`version_iban\` text,
  	\`version_routing_number\` text,
  	\`version_sort_code\` text,
  	\`version_swift_bic\` text,
  	\`version_account_type\` text,
  	\`version_instructions\` text,
  	\`version_enabled\` integer DEFAULT false NOT NULL,
  	\`version_sort_order\` numeric DEFAULT 0 NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`receive_accounts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__receive_accounts_v\`("id", "parent_id", "version_region", "version_currency", "version_beneficiary_name", "version_bank_name", "version_bank_address", "version_account_number", "version_iban", "version_routing_number", "version_sort_code", "version_swift_bic", "version_account_type", "version_instructions", "version_enabled", "version_sort_order", "version_updated_at", "version_created_at", "created_at", "updated_at") SELECT "id", "parent_id", "version_region", "version_currency", "version_beneficiary_name", "version_bank_name", "version_bank_address", "version_account_number", "version_iban", "version_routing_number", "version_sort_code", "version_swift_bic", "version_account_type", "version_instructions", "version_enabled", "version_sort_order", "version_updated_at", "version_created_at", "created_at", "updated_at" FROM \`_receive_accounts_v\`;`)
  await db.run(sql`DROP TABLE \`_receive_accounts_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__receive_accounts_v\` RENAME TO \`_receive_accounts_v\`;`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_parent_idx\` ON \`_receive_accounts_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_region_idx\` ON \`_receive_accounts_v\` (\`version_region\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_updated_at_idx\` ON \`_receive_accounts_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_created_at_idx\` ON \`_receive_accounts_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_created_at_idx\` ON \`_receive_accounts_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_updated_at_idx\` ON \`_receive_accounts_v\` (\`updated_at\`);`)
}
