import path from 'path'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { buildFigmaConfig } from '@payloadcms/figma'
import { buildConfig, type Config } from 'payload'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { Users } from './collections/Users'
import { Countries } from './collections/Countries'
import { Transfers } from './collections/Transfers'
import { Recipients } from './collections/Recipients'
import { Payments } from './collections/Payments'
import { Payouts } from './collections/Payouts'
import { LedgerEntries } from './collections/LedgerEntries'
import { Settings } from './collections/Settings'
import { ReceiveAccounts } from './collections/ReceiveAccounts'
import { PaymentNotices } from './collections/PaymentNotices'
import { Notifications } from './collections/Notifications'
import { TransferEvents } from './collections/TransferEvents'
import { getLocalDatabasePath, getPayloadSecret } from './lib/standalone-payload'
import * as initialMigration from './migrations/20261127_190552_initial_schema'
import * as hongKongIrelandMigration from './migrations/20261128_033832_add_hong_kong_ireland'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const config: Omit<Config, 'db' | 'secret' | 'editor'> = {
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [
    Admins,
    Media,
    Folders,
    Tags,
    Users,
    Countries,
    Transfers,
    Recipients,
    Payments,
    Payouts,
    LedgerEntries,
    Settings,
    ReceiveAccounts,
    PaymentNotices,
    Notifications,
    TransferEvents,
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [mcpPlugin({})],
}

export default process.env.FIGMA_EID
  ? buildFigmaConfig({ ...config, figma: {} })
  : buildConfig({
      ...config,
      db: sqliteAdapter({
        client: { url: process.env.DATABASE_URL || getLocalDatabasePath() },
        migrationDir: path.resolve(dirname, 'migrations'),
        prodMigrations: [
          {
            name: '20261127_190552_initial_schema',
            up: initialMigration.up,
            down: initialMigration.down,
          },
          {
            name: '20261128_033832_add_hong_kong_ireland',
            up: hongKongIrelandMigration.up,
            down: hongKongIrelandMigration.down,
          },
        ],
        push: false,
      }),
      secret: getPayloadSecret(),
    })
