import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`admins_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	\`refresh_count\` numeric,
  	\`refreshed_at\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`admins_sessions_order_idx\` ON \`admins_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`admins_sessions_parent_id_idx\` ON \`admins_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`admins\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`admins_updated_at_idx\` ON \`admins\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`admins_created_at_idx\` ON \`admins\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`admins_email_idx\` ON \`admins\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`admins_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`admins_rels_order_idx\` ON \`admins_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`admins_rels_parent_idx\` ON \`admins_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`admins_rels_path_idx\` ON \`admins_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`admins_rels_admins_id_idx\` ON \`admins_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`admins_rels_users_id_idx\` ON \`admins_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text NOT NULL,
  	\`_h_folders_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`_stored\` integer,
  	\`_transforms\` text,
  	\`original_filename\` text,
  	\`original_url\` text,
  	\`original_mime_type\` text,
  	\`original_filesize\` numeric,
  	\`original_width\` numeric,
  	\`original_height\` numeric,
  	\`original_prefix\` text,
  	\`original__objectkey\` text,
  	\`original__stored\` integer,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	FOREIGN KEY (\`_h_folders_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`media__h_folders_idx\` ON \`media\` (\`_h_folders_id\`);`)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_original_original_filename_idx\` ON \`media\` (\`original_filename\`);`)
  await db.run(sql`CREATE TABLE \`media_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`tags_id\` integer,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`media_rels_order_idx\` ON \`media_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`media_rels_parent_idx\` ON \`media_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`media_rels_path_idx\` ON \`media_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`media_rels_tags_id_idx\` ON \`media_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`media_rels_admins_id_idx\` ON \`media_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`media_rels_users_id_idx\` ON \`media_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_media_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_alt\` text NOT NULL,
  	\`version__h_folders_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version_url\` text,
  	\`version_thumbnail_u_r_l\` text,
  	\`version_filename\` text,
  	\`version_mime_type\` text,
  	\`version_filesize\` numeric,
  	\`version_width\` numeric,
  	\`version_height\` numeric,
  	\`version__stored\` integer,
  	\`version__transforms\` text,
  	\`version_original_filename\` text,
  	\`version_original_url\` text,
  	\`version_original_mime_type\` text,
  	\`version_original_filesize\` numeric,
  	\`version_original_width\` numeric,
  	\`version_original_height\` numeric,
  	\`version_original_prefix\` text,
  	\`version_original__objectkey\` text,
  	\`version_original__stored\` integer,
  	\`version_focal_x\` numeric,
  	\`version_focal_y\` numeric,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version__h_folders_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_media_v_parent_idx\` ON \`_media_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_version_version__h_folders_idx\` ON \`_media_v\` (\`version__h_folders_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_version_version_updated_at_idx\` ON \`_media_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_version_version_created_at_idx\` ON \`_media_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_version_version_filename_idx\` ON \`_media_v\` (\`version_filename\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_version_original_version_original_filename_idx\` ON \`_media_v\` (\`version_original_filename\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_created_at_idx\` ON \`_media_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_updated_at_idx\` ON \`_media_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_media_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`tags_id\` integer,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_media_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_media_v_rels_order_idx\` ON \`_media_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_rels_parent_idx\` ON \`_media_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_rels_path_idx\` ON \`_media_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_rels_tags_id_idx\` ON \`_media_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_rels_admins_id_idx\` ON \`_media_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_v_rels_users_id_idx\` ON \`_media_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`folders\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_h_folders_id\` integer,
  	\`name\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`_h_folders_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`folders__h_folders_idx\` ON \`folders\` (\`_h_folders_id\`);`)
  await db.run(sql`CREATE INDEX \`folders_updated_at_idx\` ON \`folders\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`folders_created_at_idx\` ON \`folders\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`folders_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`folders_rels_order_idx\` ON \`folders_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`folders_rels_parent_idx\` ON \`folders_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`folders_rels_path_idx\` ON \`folders_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`folders_rels_admins_id_idx\` ON \`folders_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`folders_rels_users_id_idx\` ON \`folders_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_folders_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version__h_folders_id\` integer,
  	\`version_name\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version__h_folders_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_folders_v_parent_idx\` ON \`_folders_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_version_version__h_folders_idx\` ON \`_folders_v\` (\`version__h_folders_id\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_version_version_updated_at_idx\` ON \`_folders_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_version_version_created_at_idx\` ON \`_folders_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_created_at_idx\` ON \`_folders_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_updated_at_idx\` ON \`_folders_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_folders_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_folders_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_folders_v_rels_order_idx\` ON \`_folders_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_rels_parent_idx\` ON \`_folders_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_rels_path_idx\` ON \`_folders_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_rels_admins_id_idx\` ON \`_folders_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_folders_v_rels_users_id_idx\` ON \`_folders_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`tags\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_h_tags_id\` integer,
  	\`name\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`_h_tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`tags__h_tags_idx\` ON \`tags\` (\`_h_tags_id\`);`)
  await db.run(sql`CREATE INDEX \`tags_updated_at_idx\` ON \`tags\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`tags_created_at_idx\` ON \`tags\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`tags_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tags_rels_order_idx\` ON \`tags_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_parent_idx\` ON \`tags_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_path_idx\` ON \`tags_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_admins_id_idx\` ON \`tags_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_users_id_idx\` ON \`tags_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_tags_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version__h_tags_id\` integer,
  	\`version_name\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version__h_tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_tags_v_parent_idx\` ON \`_tags_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version__h_tags_idx\` ON \`_tags_v\` (\`version__h_tags_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version_updated_at_idx\` ON \`_tags_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version_created_at_idx\` ON \`_tags_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_created_at_idx\` ON \`_tags_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_updated_at_idx\` ON \`_tags_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_tags_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tags_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_order_idx\` ON \`_tags_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_parent_idx\` ON \`_tags_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_path_idx\` ON \`_tags_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_admins_id_idx\` ON \`_tags_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_users_id_idx\` ON \`_tags_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	\`refresh_count\` numeric,
  	\`refreshed_at\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`avatar\` text,
  	\`language\` text DEFAULT 'zh-CN' NOT NULL,
  	\`country\` text,
  	\`kyc_tier\` text DEFAULT 'tier1' NOT NULL,
  	\`is_blocked\` integer DEFAULT false NOT NULL,
  	\`total_sent_cny\` numeric DEFAULT 0 NOT NULL,
  	\`last_signed_in_at\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`users_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_rels_order_idx\` ON \`users_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`users_rels_parent_idx\` ON \`users_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`users_rels_path_idx\` ON \`users_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`users_rels_admins_id_idx\` ON \`users_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`users_rels_users_id_idx\` ON \`users_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_users_v_version_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	\`refresh_count\` numeric,
  	\`refreshed_at\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_users_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_users_v_version_sessions_order_idx\` ON \`_users_v_version_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_version_sessions_parent_id_idx\` ON \`_users_v_version_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_users_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_name\` text NOT NULL,
  	\`version_avatar\` text,
  	\`version_language\` text DEFAULT 'zh-CN' NOT NULL,
  	\`version_country\` text,
  	\`version_kyc_tier\` text DEFAULT 'tier1' NOT NULL,
  	\`version_is_blocked\` integer DEFAULT false NOT NULL,
  	\`version_total_sent_cny\` numeric DEFAULT 0 NOT NULL,
  	\`version_last_signed_in_at\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version_email\` text NOT NULL,
  	\`version_reset_password_token\` text,
  	\`version_reset_password_expiration\` text,
  	\`version_salt\` text,
  	\`version_hash\` text,
  	\`version_reset_password_requested_at\` text,
  	\`version_login_attempts\` numeric DEFAULT 0,
  	\`version_lock_until\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_users_v_parent_idx\` ON \`_users_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_version_version_updated_at_idx\` ON \`_users_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_version_version_created_at_idx\` ON \`_users_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_version_version_email_idx\` ON \`_users_v\` (\`version_email\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_created_at_idx\` ON \`_users_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_updated_at_idx\` ON \`_users_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_users_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_users_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_users_v_rels_order_idx\` ON \`_users_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_rels_parent_idx\` ON \`_users_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_rels_path_idx\` ON \`_users_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_rels_admins_id_idx\` ON \`_users_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_users_v_rels_users_id_idx\` ON \`_users_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`countries_payout_methods\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`countries_payout_methods_order_idx\` ON \`countries_payout_methods\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`countries_payout_methods_parent_idx\` ON \`countries_payout_methods\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`countries\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`name_translations\` text,
  	\`iso_code\` text NOT NULL,
  	\`currency\` text NOT NULL,
  	\`enabled\` integer DEFAULT false NOT NULL,
  	\`min_amount_cny\` numeric DEFAULT 1 NOT NULL,
  	\`max_amount_cny\` numeric DEFAULT 50000 NOT NULL,
  	\`fee_percent\` numeric DEFAULT 0.6 NOT NULL,
  	\`fee_flat_cny\` numeric DEFAULT 3 NOT NULL,
  	\`rate_margin_percent\` numeric DEFAULT 1 NOT NULL,
  	\`requires_receiver_fields\` text,
  	\`sanctions_blocked\` integer DEFAULT false NOT NULL,
  	\`receiver_email_subject\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`countries_iso_code_idx\` ON \`countries\` (\`iso_code\`);`)
  await db.run(sql`CREATE INDEX \`countries_updated_at_idx\` ON \`countries\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`countries_created_at_idx\` ON \`countries\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`countries_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`countries_rels_order_idx\` ON \`countries_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`countries_rels_parent_idx\` ON \`countries_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`countries_rels_path_idx\` ON \`countries_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`countries_rels_admins_id_idx\` ON \`countries_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`countries_rels_users_id_idx\` ON \`countries_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_countries_v_version_payout_methods\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_countries_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_countries_v_version_payout_methods_order_idx\` ON \`_countries_v_version_payout_methods\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_version_payout_methods_parent_idx\` ON \`_countries_v_version_payout_methods\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_countries_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_name\` text NOT NULL,
  	\`version_name_translations\` text,
  	\`version_iso_code\` text NOT NULL,
  	\`version_currency\` text NOT NULL,
  	\`version_enabled\` integer DEFAULT false NOT NULL,
  	\`version_min_amount_cny\` numeric DEFAULT 1 NOT NULL,
  	\`version_max_amount_cny\` numeric DEFAULT 50000 NOT NULL,
  	\`version_fee_percent\` numeric DEFAULT 0.6 NOT NULL,
  	\`version_fee_flat_cny\` numeric DEFAULT 3 NOT NULL,
  	\`version_rate_margin_percent\` numeric DEFAULT 1 NOT NULL,
  	\`version_requires_receiver_fields\` text,
  	\`version_sanctions_blocked\` integer DEFAULT false NOT NULL,
  	\`version_receiver_email_subject\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_countries_v_parent_idx\` ON \`_countries_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_version_version_iso_code_idx\` ON \`_countries_v\` (\`version_iso_code\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_version_version_updated_at_idx\` ON \`_countries_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_version_version_created_at_idx\` ON \`_countries_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_created_at_idx\` ON \`_countries_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_updated_at_idx\` ON \`_countries_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_countries_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_countries_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_countries_v_rels_order_idx\` ON \`_countries_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_rels_parent_idx\` ON \`_countries_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_rels_path_idx\` ON \`_countries_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_rels_admins_id_idx\` ON \`_countries_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_countries_v_rels_users_id_idx\` ON \`_countries_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`transfers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`reference\` text NOT NULL,
  	\`sender_id\` integer NOT NULL,
  	\`country_id\` integer NOT NULL,
  	\`status\` text DEFAULT 'awaiting_payment' NOT NULL,
  	\`purpose\` text NOT NULL,
  	\`note\` text,
  	\`amount_cny\` numeric NOT NULL,
  	\`amount_usd\` numeric NOT NULL,
  	\`fee_cny\` numeric NOT NULL,
  	\`rate_cny_to_usd\` numeric NOT NULL,
  	\`rate_usd_to_payout\` numeric NOT NULL,
  	\`payout_amount\` numeric NOT NULL,
  	\`payout_currency\` text NOT NULL,
  	\`total_to_pay_cny\` numeric NOT NULL,
  	\`receiver_full_name\` text NOT NULL,
  	\`receiver_email\` text NOT NULL,
  	\`receiver_bank\` text,
  	\`receiver_account_number\` text,
  	\`receiver_account_name_verified\` text,
  	\`rate_locked_until\` text,
  	\`payment_id\` integer,
  	\`payout_id\` integer,
  	\`provider_reference\` text,
  	\`failure_reason\` text,
  	\`receiver_email_sent_at\` text,
  	\`sandbox\` integer DEFAULT false NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`sender_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`country_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`payment_id\`) REFERENCES \`payments\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`payout_id\`) REFERENCES \`payouts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`transfers_reference_idx\` ON \`transfers\` (\`reference\`);`)
  await db.run(sql`CREATE INDEX \`transfers_sender_idx\` ON \`transfers\` (\`sender_id\`);`)
  await db.run(sql`CREATE INDEX \`transfers_country_idx\` ON \`transfers\` (\`country_id\`);`)
  await db.run(sql`CREATE INDEX \`transfers_status_idx\` ON \`transfers\` (\`status\`);`)
  await db.run(sql`CREATE INDEX \`transfers_payment_idx\` ON \`transfers\` (\`payment_id\`);`)
  await db.run(sql`CREATE INDEX \`transfers_payout_idx\` ON \`transfers\` (\`payout_id\`);`)
  await db.run(sql`CREATE INDEX \`transfers_updated_at_idx\` ON \`transfers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`transfers_created_at_idx\` ON \`transfers\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`transfers_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`transfers_rels_order_idx\` ON \`transfers_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`transfers_rels_parent_idx\` ON \`transfers_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`transfers_rels_path_idx\` ON \`transfers_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`transfers_rels_admins_id_idx\` ON \`transfers_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`transfers_rels_users_id_idx\` ON \`transfers_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_transfers_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_reference\` text NOT NULL,
  	\`version_sender_id\` integer NOT NULL,
  	\`version_country_id\` integer NOT NULL,
  	\`version_status\` text DEFAULT 'awaiting_payment' NOT NULL,
  	\`version_purpose\` text NOT NULL,
  	\`version_note\` text,
  	\`version_amount_cny\` numeric NOT NULL,
  	\`version_amount_usd\` numeric NOT NULL,
  	\`version_fee_cny\` numeric NOT NULL,
  	\`version_rate_cny_to_usd\` numeric NOT NULL,
  	\`version_rate_usd_to_payout\` numeric NOT NULL,
  	\`version_payout_amount\` numeric NOT NULL,
  	\`version_payout_currency\` text NOT NULL,
  	\`version_total_to_pay_cny\` numeric NOT NULL,
  	\`version_receiver_full_name\` text NOT NULL,
  	\`version_receiver_email\` text NOT NULL,
  	\`version_receiver_bank\` text,
  	\`version_receiver_account_number\` text,
  	\`version_receiver_account_name_verified\` text,
  	\`version_rate_locked_until\` text,
  	\`version_payment_id\` integer,
  	\`version_payout_id\` integer,
  	\`version_provider_reference\` text,
  	\`version_failure_reason\` text,
  	\`version_receiver_email_sent_at\` text,
  	\`version_sandbox\` integer DEFAULT false NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_sender_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_country_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_payment_id\`) REFERENCES \`payments\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_payout_id\`) REFERENCES \`payouts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_transfers_v_parent_idx\` ON \`_transfers_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_reference_idx\` ON \`_transfers_v\` (\`version_reference\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_sender_idx\` ON \`_transfers_v\` (\`version_sender_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_country_idx\` ON \`_transfers_v\` (\`version_country_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_status_idx\` ON \`_transfers_v\` (\`version_status\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_payment_idx\` ON \`_transfers_v\` (\`version_payment_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_payout_idx\` ON \`_transfers_v\` (\`version_payout_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_updated_at_idx\` ON \`_transfers_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_version_version_created_at_idx\` ON \`_transfers_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_created_at_idx\` ON \`_transfers_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_updated_at_idx\` ON \`_transfers_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_transfers_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_transfers_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_transfers_v_rels_order_idx\` ON \`_transfers_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_rels_parent_idx\` ON \`_transfers_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_rels_path_idx\` ON \`_transfers_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_rels_admins_id_idx\` ON \`_transfers_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfers_v_rels_users_id_idx\` ON \`_transfers_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`recipients\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`owner_id\` integer NOT NULL,
  	\`country_id\` integer NOT NULL,
  	\`full_name\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`bank\` text,
  	\`account_number\` text,
  	\`is_default\` integer DEFAULT false,
  	\`times_used\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`owner_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`country_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`recipients_owner_idx\` ON \`recipients\` (\`owner_id\`);`)
  await db.run(sql`CREATE INDEX \`recipients_country_idx\` ON \`recipients\` (\`country_id\`);`)
  await db.run(sql`CREATE INDEX \`recipients_updated_at_idx\` ON \`recipients\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`recipients_created_at_idx\` ON \`recipients\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`recipients_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`recipients\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`recipients_rels_order_idx\` ON \`recipients_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`recipients_rels_parent_idx\` ON \`recipients_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`recipients_rels_path_idx\` ON \`recipients_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`recipients_rels_admins_id_idx\` ON \`recipients_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`recipients_rels_users_id_idx\` ON \`recipients_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_recipients_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_owner_id\` integer NOT NULL,
  	\`version_country_id\` integer NOT NULL,
  	\`version_full_name\` text NOT NULL,
  	\`version_email\` text NOT NULL,
  	\`version_bank\` text,
  	\`version_account_number\` text,
  	\`version_is_default\` integer DEFAULT false,
  	\`version_times_used\` numeric DEFAULT 0,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`recipients\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_owner_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_country_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_recipients_v_parent_idx\` ON \`_recipients_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_version_version_owner_idx\` ON \`_recipients_v\` (\`version_owner_id\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_version_version_country_idx\` ON \`_recipients_v\` (\`version_country_id\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_version_version_updated_at_idx\` ON \`_recipients_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_version_version_created_at_idx\` ON \`_recipients_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_created_at_idx\` ON \`_recipients_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_updated_at_idx\` ON \`_recipients_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_recipients_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_recipients_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_recipients_v_rels_order_idx\` ON \`_recipients_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_rels_parent_idx\` ON \`_recipients_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_rels_path_idx\` ON \`_recipients_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_rels_admins_id_idx\` ON \`_recipients_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_recipients_v_rels_users_id_idx\` ON \`_recipients_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payments\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`reference\` text NOT NULL,
  	\`transfer_id\` integer NOT NULL,
  	\`sender_id\` integer NOT NULL,
  	\`status\` text DEFAULT 'created' NOT NULL,
  	\`amount_cny\` numeric NOT NULL,
  	\`currency\` text DEFAULT 'CNY' NOT NULL,
  	\`provider\` text DEFAULT 'sandbox' NOT NULL,
  	\`checkout_url\` text,
  	\`expires_at\` text,
  	\`provider_reference\` text,
  	\`webhook_received\` integer DEFAULT false,
  	\`webhook_payload\` text,
  	\`sandbox\` integer DEFAULT false NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`sender_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payments_reference_idx\` ON \`payments\` (\`reference\`);`)
  await db.run(sql`CREATE INDEX \`payments_transfer_idx\` ON \`payments\` (\`transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`payments_sender_idx\` ON \`payments\` (\`sender_id\`);`)
  await db.run(sql`CREATE INDEX \`payments_status_idx\` ON \`payments\` (\`status\`);`)
  await db.run(sql`CREATE INDEX \`payments_updated_at_idx\` ON \`payments\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payments_created_at_idx\` ON \`payments\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payments_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payments\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payments_rels_order_idx\` ON \`payments_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payments_rels_parent_idx\` ON \`payments_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payments_rels_path_idx\` ON \`payments_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payments_rels_admins_id_idx\` ON \`payments_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`payments_rels_users_id_idx\` ON \`payments_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_payments_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_reference\` text NOT NULL,
  	\`version_transfer_id\` integer NOT NULL,
  	\`version_sender_id\` integer NOT NULL,
  	\`version_status\` text DEFAULT 'created' NOT NULL,
  	\`version_amount_cny\` numeric NOT NULL,
  	\`version_currency\` text DEFAULT 'CNY' NOT NULL,
  	\`version_provider\` text DEFAULT 'sandbox' NOT NULL,
  	\`version_checkout_url\` text,
  	\`version_expires_at\` text,
  	\`version_provider_reference\` text,
  	\`version_webhook_received\` integer DEFAULT false,
  	\`version_webhook_payload\` text,
  	\`version_sandbox\` integer DEFAULT false NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payments\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_sender_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_payments_v_parent_idx\` ON \`_payments_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_version_version_reference_idx\` ON \`_payments_v\` (\`version_reference\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_version_version_transfer_idx\` ON \`_payments_v\` (\`version_transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_version_version_sender_idx\` ON \`_payments_v\` (\`version_sender_id\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_version_version_status_idx\` ON \`_payments_v\` (\`version_status\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_version_version_updated_at_idx\` ON \`_payments_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_version_version_created_at_idx\` ON \`_payments_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_created_at_idx\` ON \`_payments_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_updated_at_idx\` ON \`_payments_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_payments_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_payments_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_payments_v_rels_order_idx\` ON \`_payments_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_rels_parent_idx\` ON \`_payments_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_rels_path_idx\` ON \`_payments_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_rels_admins_id_idx\` ON \`_payments_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_payments_v_rels_users_id_idx\` ON \`_payments_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payouts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`reference\` text NOT NULL,
  	\`transfer_id\` integer NOT NULL,
  	\`sender_id\` integer NOT NULL,
  	\`country_id\` integer NOT NULL,
  	\`status\` text DEFAULT 'pending' NOT NULL,
  	\`amount\` numeric NOT NULL,
  	\`currency\` text NOT NULL,
  	\`receiver_name\` text NOT NULL,
  	\`receiver_account\` text NOT NULL,
  	\`provider_reference\` text,
  	\`paid_at\` text,
  	\`receiver_email_sent_at\` text,
  	\`sandbox\` integer DEFAULT false NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`sender_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`country_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payouts_reference_idx\` ON \`payouts\` (\`reference\`);`)
  await db.run(sql`CREATE INDEX \`payouts_transfer_idx\` ON \`payouts\` (\`transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`payouts_sender_idx\` ON \`payouts\` (\`sender_id\`);`)
  await db.run(sql`CREATE INDEX \`payouts_country_idx\` ON \`payouts\` (\`country_id\`);`)
  await db.run(sql`CREATE INDEX \`payouts_status_idx\` ON \`payouts\` (\`status\`);`)
  await db.run(sql`CREATE INDEX \`payouts_updated_at_idx\` ON \`payouts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payouts_created_at_idx\` ON \`payouts\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payouts_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payouts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payouts_rels_order_idx\` ON \`payouts_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payouts_rels_parent_idx\` ON \`payouts_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payouts_rels_path_idx\` ON \`payouts_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payouts_rels_admins_id_idx\` ON \`payouts_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`payouts_rels_users_id_idx\` ON \`payouts_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_payouts_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_reference\` text NOT NULL,
  	\`version_transfer_id\` integer NOT NULL,
  	\`version_sender_id\` integer NOT NULL,
  	\`version_country_id\` integer NOT NULL,
  	\`version_status\` text DEFAULT 'pending' NOT NULL,
  	\`version_amount\` numeric NOT NULL,
  	\`version_currency\` text NOT NULL,
  	\`version_receiver_name\` text NOT NULL,
  	\`version_receiver_account\` text NOT NULL,
  	\`version_provider_reference\` text,
  	\`version_paid_at\` text,
  	\`version_receiver_email_sent_at\` text,
  	\`version_sandbox\` integer DEFAULT false NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payouts\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_sender_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_country_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_payouts_v_parent_idx\` ON \`_payouts_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_reference_idx\` ON \`_payouts_v\` (\`version_reference\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_transfer_idx\` ON \`_payouts_v\` (\`version_transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_sender_idx\` ON \`_payouts_v\` (\`version_sender_id\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_country_idx\` ON \`_payouts_v\` (\`version_country_id\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_status_idx\` ON \`_payouts_v\` (\`version_status\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_updated_at_idx\` ON \`_payouts_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_version_version_created_at_idx\` ON \`_payouts_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_created_at_idx\` ON \`_payouts_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_updated_at_idx\` ON \`_payouts_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_payouts_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_payouts_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_payouts_v_rels_order_idx\` ON \`_payouts_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_rels_parent_idx\` ON \`_payouts_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_rels_path_idx\` ON \`_payouts_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_rels_admins_id_idx\` ON \`_payouts_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_payouts_v_rels_users_id_idx\` ON \`_payouts_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`ledger_entries\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`reference\` text NOT NULL,
  	\`transfer_id\` integer NOT NULL,
  	\`entry_type\` text NOT NULL,
  	\`amount\` numeric NOT NULL,
  	\`currency\` text NOT NULL,
  	\`rate\` numeric,
  	\`description\` text NOT NULL,
  	\`entry_date\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`ledger_entries_reference_idx\` ON \`ledger_entries\` (\`reference\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_transfer_idx\` ON \`ledger_entries\` (\`transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_updated_at_idx\` ON \`ledger_entries\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_created_at_idx\` ON \`ledger_entries\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`ledger_entries_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`ledger_entries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`ledger_entries_rels_order_idx\` ON \`ledger_entries_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_rels_parent_idx\` ON \`ledger_entries_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_rels_path_idx\` ON \`ledger_entries_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_rels_admins_id_idx\` ON \`ledger_entries_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`ledger_entries_rels_users_id_idx\` ON \`ledger_entries_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_ledger_entries_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_reference\` text NOT NULL,
  	\`version_transfer_id\` integer NOT NULL,
  	\`version_entry_type\` text NOT NULL,
  	\`version_amount\` numeric NOT NULL,
  	\`version_currency\` text NOT NULL,
  	\`version_rate\` numeric,
  	\`version_description\` text NOT NULL,
  	\`version_entry_date\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`ledger_entries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_parent_idx\` ON \`_ledger_entries_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_version_version_reference_idx\` ON \`_ledger_entries_v\` (\`version_reference\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_version_version_transfer_idx\` ON \`_ledger_entries_v\` (\`version_transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_version_version_updated_at_idx\` ON \`_ledger_entries_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_version_version_created_at_idx\` ON \`_ledger_entries_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_created_at_idx\` ON \`_ledger_entries_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_updated_at_idx\` ON \`_ledger_entries_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_ledger_entries_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_ledger_entries_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_rels_order_idx\` ON \`_ledger_entries_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_rels_parent_idx\` ON \`_ledger_entries_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_rels_path_idx\` ON \`_ledger_entries_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_rels_admins_id_idx\` ON \`_ledger_entries_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_ledger_entries_v_rels_users_id_idx\` ON \`_ledger_entries_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`value\` text NOT NULL,
  	\`is_public\` integer DEFAULT false NOT NULL,
  	\`sensitive\` integer DEFAULT false NOT NULL,
  	\`description\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`settings_key_idx\` ON \`settings\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`settings_updated_at_idx\` ON \`settings\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`settings_created_at_idx\` ON \`settings\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`settings_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`settings\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`settings_rels_order_idx\` ON \`settings_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`settings_rels_parent_idx\` ON \`settings_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`settings_rels_path_idx\` ON \`settings_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`settings_rels_admins_id_idx\` ON \`settings_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`settings_rels_users_id_idx\` ON \`settings_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_settings_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_key\` text NOT NULL,
  	\`version_value\` text NOT NULL,
  	\`version_is_public\` integer DEFAULT false NOT NULL,
  	\`version_sensitive\` integer DEFAULT false NOT NULL,
  	\`version_description\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`settings\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_settings_v_parent_idx\` ON \`_settings_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_version_version_key_idx\` ON \`_settings_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_version_version_updated_at_idx\` ON \`_settings_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_version_version_created_at_idx\` ON \`_settings_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_created_at_idx\` ON \`_settings_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_updated_at_idx\` ON \`_settings_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_settings_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_settings_v_rels_order_idx\` ON \`_settings_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_rels_parent_idx\` ON \`_settings_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_rels_path_idx\` ON \`_settings_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_rels_admins_id_idx\` ON \`_settings_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_rels_users_id_idx\` ON \`_settings_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`receive_accounts\` (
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
  await db.run(sql`CREATE UNIQUE INDEX \`receive_accounts_region_idx\` ON \`receive_accounts\` (\`region\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_updated_at_idx\` ON \`receive_accounts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_created_at_idx\` ON \`receive_accounts\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`receive_accounts_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`receive_accounts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`receive_accounts_rels_order_idx\` ON \`receive_accounts_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_rels_parent_idx\` ON \`receive_accounts_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_rels_path_idx\` ON \`receive_accounts_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_rels_admins_id_idx\` ON \`receive_accounts_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`receive_accounts_rels_users_id_idx\` ON \`receive_accounts_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_receive_accounts_v\` (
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
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_parent_idx\` ON \`_receive_accounts_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_region_idx\` ON \`_receive_accounts_v\` (\`version_region\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_updated_at_idx\` ON \`_receive_accounts_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_version_version_created_at_idx\` ON \`_receive_accounts_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_created_at_idx\` ON \`_receive_accounts_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_updated_at_idx\` ON \`_receive_accounts_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_receive_accounts_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_receive_accounts_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_rels_order_idx\` ON \`_receive_accounts_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_rels_parent_idx\` ON \`_receive_accounts_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_rels_path_idx\` ON \`_receive_accounts_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_rels_admins_id_idx\` ON \`_receive_accounts_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_receive_accounts_v_rels_users_id_idx\` ON \`_receive_accounts_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payment_notices\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`reference\` text NOT NULL,
  	\`receive_account_id\` integer NOT NULL,
  	\`sender_name\` text NOT NULL,
  	\`sender_email\` text NOT NULL,
  	\`sender_country\` text NOT NULL,
  	\`amount\` numeric NOT NULL,
  	\`currency\` text NOT NULL,
  	\`receive_currency\` text NOT NULL,
  	\`paid_at\` text NOT NULL,
  	\`bank_reference\` text,
  	\`note\` text,
  	\`consent\` integer DEFAULT false NOT NULL,
  	\`website\` text,
  	\`status\` text DEFAULT 'submitted' NOT NULL,
  	\`admin_note\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`receive_account_id\`) REFERENCES \`receive_accounts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payment_notices_reference_idx\` ON \`payment_notices\` (\`reference\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_receive_account_idx\` ON \`payment_notices\` (\`receive_account_id\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_updated_at_idx\` ON \`payment_notices\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_created_at_idx\` ON \`payment_notices\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payment_notices_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payment_notices\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payment_notices_rels_order_idx\` ON \`payment_notices_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_rels_parent_idx\` ON \`payment_notices_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_rels_path_idx\` ON \`payment_notices_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_rels_admins_id_idx\` ON \`payment_notices_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`payment_notices_rels_users_id_idx\` ON \`payment_notices_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_payment_notices_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_reference\` text NOT NULL,
  	\`version_receive_account_id\` integer NOT NULL,
  	\`version_sender_name\` text NOT NULL,
  	\`version_sender_email\` text NOT NULL,
  	\`version_sender_country\` text NOT NULL,
  	\`version_amount\` numeric NOT NULL,
  	\`version_currency\` text NOT NULL,
  	\`version_receive_currency\` text NOT NULL,
  	\`version_paid_at\` text NOT NULL,
  	\`version_bank_reference\` text,
  	\`version_note\` text,
  	\`version_consent\` integer DEFAULT false NOT NULL,
  	\`version_website\` text,
  	\`version_status\` text DEFAULT 'submitted' NOT NULL,
  	\`version_admin_note\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payment_notices\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_receive_account_id\`) REFERENCES \`receive_accounts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_parent_idx\` ON \`_payment_notices_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_version_version_reference_idx\` ON \`_payment_notices_v\` (\`version_reference\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_version_version_receive_account_idx\` ON \`_payment_notices_v\` (\`version_receive_account_id\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_version_version_updated_at_idx\` ON \`_payment_notices_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_version_version_created_at_idx\` ON \`_payment_notices_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_created_at_idx\` ON \`_payment_notices_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_updated_at_idx\` ON \`_payment_notices_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_payment_notices_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_payment_notices_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_rels_order_idx\` ON \`_payment_notices_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_rels_parent_idx\` ON \`_payment_notices_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_rels_path_idx\` ON \`_payment_notices_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_rels_admins_id_idx\` ON \`_payment_notices_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_payment_notices_v_rels_users_id_idx\` ON \`_payment_notices_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`notifications\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`user_id\` integer NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text NOT NULL,
  	\`type\` text NOT NULL,
  	\`transfer_id\` integer,
  	\`read\` integer DEFAULT false,
  	\`link\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`notifications_user_idx\` ON \`notifications\` (\`user_id\`);`)
  await db.run(sql`CREATE INDEX \`notifications_transfer_idx\` ON \`notifications\` (\`transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`notifications_updated_at_idx\` ON \`notifications\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`notifications_created_at_idx\` ON \`notifications\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`notifications_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`notifications\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`notifications_rels_order_idx\` ON \`notifications_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`notifications_rels_parent_idx\` ON \`notifications_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`notifications_rels_path_idx\` ON \`notifications_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`notifications_rels_admins_id_idx\` ON \`notifications_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`notifications_rels_users_id_idx\` ON \`notifications_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_notifications_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_user_id\` integer NOT NULL,
  	\`version_title\` text NOT NULL,
  	\`version_body\` text NOT NULL,
  	\`version_type\` text NOT NULL,
  	\`version_transfer_id\` integer,
  	\`version_read\` integer DEFAULT false,
  	\`version_link\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`notifications\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_user_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_notifications_v_parent_idx\` ON \`_notifications_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_version_version_user_idx\` ON \`_notifications_v\` (\`version_user_id\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_version_version_transfer_idx\` ON \`_notifications_v\` (\`version_transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_version_version_updated_at_idx\` ON \`_notifications_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_version_version_created_at_idx\` ON \`_notifications_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_created_at_idx\` ON \`_notifications_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_updated_at_idx\` ON \`_notifications_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_notifications_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_notifications_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_notifications_v_rels_order_idx\` ON \`_notifications_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_rels_parent_idx\` ON \`_notifications_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_rels_path_idx\` ON \`_notifications_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_rels_admins_id_idx\` ON \`_notifications_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_notifications_v_rels_users_id_idx\` ON \`_notifications_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`transfer_events\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`transfer_id\` integer NOT NULL,
  	\`type\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`actor_id\` integer,
  	\`metadata\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`actor_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`transfer_events_transfer_idx\` ON \`transfer_events\` (\`transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_actor_idx\` ON \`transfer_events\` (\`actor_id\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_updated_at_idx\` ON \`transfer_events\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_created_at_idx\` ON \`transfer_events\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`transfer_events_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`transfer_events\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`transfer_events_rels_order_idx\` ON \`transfer_events_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_rels_parent_idx\` ON \`transfer_events_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_rels_path_idx\` ON \`transfer_events_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_rels_admins_id_idx\` ON \`transfer_events_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`transfer_events_rels_users_id_idx\` ON \`transfer_events_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_transfer_events_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_transfer_id\` integer NOT NULL,
  	\`version_type\` text NOT NULL,
  	\`version_description\` text NOT NULL,
  	\`version_actor_id\` integer,
  	\`version_metadata\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`transfer_events\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_transfer_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_actor_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_parent_idx\` ON \`_transfer_events_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_version_version_transfer_idx\` ON \`_transfer_events_v\` (\`version_transfer_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_version_version_actor_idx\` ON \`_transfer_events_v\` (\`version_actor_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_version_version_updated_at_idx\` ON \`_transfer_events_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_version_version_created_at_idx\` ON \`_transfer_events_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_created_at_idx\` ON \`_transfer_events_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_updated_at_idx\` ON \`_transfer_events_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_transfer_events_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_transfer_events_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_rels_order_idx\` ON \`_transfer_events_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_rels_parent_idx\` ON \`_transfer_events_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_rels_path_idx\` ON \`_transfer_events_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_rels_admins_id_idx\` ON \`_transfer_events_v_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`_transfer_events_v_rels_users_id_idx\` ON \`_transfer_events_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`media_id\` integer,
  	\`folders_id\` integer,
  	\`tags_id\` integer,
  	\`users_id\` integer,
  	\`countries_id\` integer,
  	\`transfers_id\` integer,
  	\`recipients_id\` integer,
  	\`payments_id\` integer,
  	\`payouts_id\` integer,
  	\`ledger_entries_id\` integer,
  	\`settings_id\` integer,
  	\`receive_accounts_id\` integer,
  	\`payment_notices_id\` integer,
  	\`notifications_id\` integer,
  	\`transfer_events_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`folders_id\`) REFERENCES \`folders\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`countries_id\`) REFERENCES \`countries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`transfers_id\`) REFERENCES \`transfers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`recipients_id\`) REFERENCES \`recipients\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`payments_id\`) REFERENCES \`payments\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`payouts_id\`) REFERENCES \`payouts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`ledger_entries_id\`) REFERENCES \`ledger_entries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`settings_id\`) REFERENCES \`settings\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`receive_accounts_id\`) REFERENCES \`receive_accounts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`payment_notices_id\`) REFERENCES \`payment_notices\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`notifications_id\`) REFERENCES \`notifications\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`transfer_events_id\`) REFERENCES \`transfer_events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_admins_id_idx\` ON \`payload_locked_documents_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_folders_id_idx\` ON \`payload_locked_documents_rels\` (\`folders_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_tags_id_idx\` ON \`payload_locked_documents_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_countries_id_idx\` ON \`payload_locked_documents_rels\` (\`countries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_transfers_id_idx\` ON \`payload_locked_documents_rels\` (\`transfers_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_recipients_id_idx\` ON \`payload_locked_documents_rels\` (\`recipients_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_payments_id_idx\` ON \`payload_locked_documents_rels\` (\`payments_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_payouts_id_idx\` ON \`payload_locked_documents_rels\` (\`payouts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_ledger_entries_id_idx\` ON \`payload_locked_documents_rels\` (\`ledger_entries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_settings_id_idx\` ON \`payload_locked_documents_rels\` (\`settings_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_receive_accounts_id_idx\` ON \`payload_locked_documents_rels\` (\`receive_accounts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_payment_notices_id_idx\` ON \`payload_locked_documents_rels\` (\`payment_notices_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_notifications_id_idx\` ON \`payload_locked_documents_rels\` (\`notifications_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_transfer_events_id_idx\` ON \`payload_locked_documents_rels\` (\`transfer_events_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_admins_id_idx\` ON \`payload_preferences_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_llm_instructions\` (
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`entity_slug\` text NOT NULL,
  	\`entity_type\` text NOT NULL,
  	\`additional_instructions\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_entity_slug_idx\` ON \`payload_llm_instructions\` (\`entity_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_updated_at_idx\` ON \`payload_llm_instructions\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_created_at_idx\` ON \`payload_llm_instructions\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_llm_instructions_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` text NOT NULL,
  	\`path\` text NOT NULL,
  	\`admins_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_llm_instructions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`admins_id\`) REFERENCES \`admins\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_order_idx\` ON \`payload_llm_instructions_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_parent_idx\` ON \`payload_llm_instructions_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_path_idx\` ON \`payload_llm_instructions_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_admins_id_idx\` ON \`payload_llm_instructions_rels\` (\`admins_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_llm_instructions_rels_users_id_idx\` ON \`payload_llm_instructions_rels\` (\`users_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`admins_sessions\`;`)
  await db.run(sql`DROP TABLE \`admins\`;`)
  await db.run(sql`DROP TABLE \`admins_rels\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`media_rels\`;`)
  await db.run(sql`DROP TABLE \`_media_v\`;`)
  await db.run(sql`DROP TABLE \`_media_v_rels\`;`)
  await db.run(sql`DROP TABLE \`folders\`;`)
  await db.run(sql`DROP TABLE \`folders_rels\`;`)
  await db.run(sql`DROP TABLE \`_folders_v\`;`)
  await db.run(sql`DROP TABLE \`_folders_v_rels\`;`)
  await db.run(sql`DROP TABLE \`tags\`;`)
  await db.run(sql`DROP TABLE \`tags_rels\`;`)
  await db.run(sql`DROP TABLE \`_tags_v\`;`)
  await db.run(sql`DROP TABLE \`_tags_v_rels\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`users_rels\`;`)
  await db.run(sql`DROP TABLE \`_users_v_version_sessions\`;`)
  await db.run(sql`DROP TABLE \`_users_v\`;`)
  await db.run(sql`DROP TABLE \`_users_v_rels\`;`)
  await db.run(sql`DROP TABLE \`countries_payout_methods\`;`)
  await db.run(sql`DROP TABLE \`countries\`;`)
  await db.run(sql`DROP TABLE \`countries_rels\`;`)
  await db.run(sql`DROP TABLE \`_countries_v_version_payout_methods\`;`)
  await db.run(sql`DROP TABLE \`_countries_v\`;`)
  await db.run(sql`DROP TABLE \`_countries_v_rels\`;`)
  await db.run(sql`DROP TABLE \`transfers\`;`)
  await db.run(sql`DROP TABLE \`transfers_rels\`;`)
  await db.run(sql`DROP TABLE \`_transfers_v\`;`)
  await db.run(sql`DROP TABLE \`_transfers_v_rels\`;`)
  await db.run(sql`DROP TABLE \`recipients\`;`)
  await db.run(sql`DROP TABLE \`recipients_rels\`;`)
  await db.run(sql`DROP TABLE \`_recipients_v\`;`)
  await db.run(sql`DROP TABLE \`_recipients_v_rels\`;`)
  await db.run(sql`DROP TABLE \`payments\`;`)
  await db.run(sql`DROP TABLE \`payments_rels\`;`)
  await db.run(sql`DROP TABLE \`_payments_v\`;`)
  await db.run(sql`DROP TABLE \`_payments_v_rels\`;`)
  await db.run(sql`DROP TABLE \`payouts\`;`)
  await db.run(sql`DROP TABLE \`payouts_rels\`;`)
  await db.run(sql`DROP TABLE \`_payouts_v\`;`)
  await db.run(sql`DROP TABLE \`_payouts_v_rels\`;`)
  await db.run(sql`DROP TABLE \`ledger_entries\`;`)
  await db.run(sql`DROP TABLE \`ledger_entries_rels\`;`)
  await db.run(sql`DROP TABLE \`_ledger_entries_v\`;`)
  await db.run(sql`DROP TABLE \`_ledger_entries_v_rels\`;`)
  await db.run(sql`DROP TABLE \`settings\`;`)
  await db.run(sql`DROP TABLE \`settings_rels\`;`)
  await db.run(sql`DROP TABLE \`_settings_v\`;`)
  await db.run(sql`DROP TABLE \`_settings_v_rels\`;`)
  await db.run(sql`DROP TABLE \`receive_accounts\`;`)
  await db.run(sql`DROP TABLE \`receive_accounts_rels\`;`)
  await db.run(sql`DROP TABLE \`_receive_accounts_v\`;`)
  await db.run(sql`DROP TABLE \`_receive_accounts_v_rels\`;`)
  await db.run(sql`DROP TABLE \`payment_notices\`;`)
  await db.run(sql`DROP TABLE \`payment_notices_rels\`;`)
  await db.run(sql`DROP TABLE \`_payment_notices_v\`;`)
  await db.run(sql`DROP TABLE \`_payment_notices_v_rels\`;`)
  await db.run(sql`DROP TABLE \`notifications\`;`)
  await db.run(sql`DROP TABLE \`notifications_rels\`;`)
  await db.run(sql`DROP TABLE \`_notifications_v\`;`)
  await db.run(sql`DROP TABLE \`_notifications_v_rels\`;`)
  await db.run(sql`DROP TABLE \`transfer_events\`;`)
  await db.run(sql`DROP TABLE \`transfer_events_rels\`;`)
  await db.run(sql`DROP TABLE \`_transfer_events_v\`;`)
  await db.run(sql`DROP TABLE \`_transfer_events_v_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`payload_llm_instructions\`;`)
  await db.run(sql`DROP TABLE \`payload_llm_instructions_rels\`;`)
}
