import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const dataDirectory = path.resolve(process.cwd(), '.data')
const secretFile = path.join(dataDirectory, 'payload-secret')

export function getPayloadSecret() {
  if (process.env.PAYLOAD_SECRET) return process.env.PAYLOAD_SECRET

  if (existsSync(secretFile)) {
    const savedSecret = readFileSync(secretFile, 'utf8').trim()
    if (savedSecret) return savedSecret
  }

  mkdirSync(dataDirectory, { recursive: true })
  const secret = randomBytes(48).toString('hex')
  writeFileSync(secretFile, secret, { encoding: 'utf8', mode: 0o600 })
  return secret
}

export function getLocalDatabasePath() {
  const databasePath = path.resolve(dataDirectory, 'landed.db')
  return `file:${databasePath.replaceAll('\\', '/')}`
}
