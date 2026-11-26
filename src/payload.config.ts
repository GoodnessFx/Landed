import path from 'path'
import { buildFigmaConfig } from '@payloadcms/figma'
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

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildFigmaConfig({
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
  figma: {},
})
