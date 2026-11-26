import { readFile, readdir } from 'node:fs/promises'

const directory = new URL('../src/i18n/messages/', import.meta.url)
const files = (await readdir(directory)).filter((file) => file.endsWith('.json')).sort()
const dictionaries = await Promise.all(
  files.map(async (file) => [file, JSON.parse(await readFile(new URL(file, directory), 'utf8'))]),
)
const reference = Object.keys(dictionaries.find(([file]) => file === 'en.json')[1]).sort()
let failed = false

for (const [file, dictionary] of dictionaries) {
  const keys = Object.keys(dictionary).sort()
  const missing = reference.filter((key) => !keys.includes(key))
  const extra = keys.filter((key) => !reference.includes(key))
  const empty = keys.filter((key) => typeof dictionary[key] !== 'string' || !dictionary[key].trim())

  if (missing.length || extra.length || empty.length) {
    failed = true
    console.error(`${file}:`)
    if (missing.length) console.error(`  Missing: ${missing.join(', ')}`)
    if (extra.length) console.error(`  Extra: ${extra.join(', ')}`)
    if (empty.length) console.error(`  Empty: ${empty.join(', ')}`)
  }
}

if (failed) process.exit(1)
console.log(`Locale check passed: ${files.length} files, ${reference.length} keys each.`)
