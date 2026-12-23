import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'

const root = new URL('../', import.meta.url)
const read = (path: string) => readFile(new URL(path, root), 'utf8')
const manifest = JSON.parse(await read('package.json'))
const members = Object.keys(manifest.dependencies)
const installed = async (name: string) => JSON.parse(await read(`node_modules/${name}/package.json`))

/** The `id` and `name` of every row a patch inserts. */
const rowsOf = (patch: string) =>
  [...patch.matchAll(/^ {4}- id: (\S+)\n {6}name: '([^']+)'$/gmu)].map(([, id, name]) => ({ id, name }))

test('mounts each member with the row it declares for itself', async () => {
  const rows = rowsOf(await read(manifest.dsh.bundle.patch))
  assert.deepEqual(rows.map(row => row.name).toSorted(), members.toSorted())
  for (const row of rows) {
    const { dsh } = await installed(row.name)
    assert.deepEqual(rowsOf(await read(`node_modules/${row.name}/${dsh.bundle.patch}`)), [row])
  }
})

test('requires what the strictest member requires', async () => {
  const ranges = await Promise.all(members.map(async name => (await installed(name)).engines.dsh as string))
  const strictest = ranges.toSorted((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1)
  assert.ok(ranges.every(range => /^>=\d\S*$/u.test(range)), ranges.join(', '))
  assert.equal(manifest.engines.dsh, strictest)
})

test('ships no runtime code', () => {
  assert.deepEqual(Object.keys(manifest.exports), ['./locale/*.json', './icon'])
  assert.deepEqual(Object.keys(manifest.dsh), ['bundle'])
  assert.deepEqual(manifest.files.filter((file: string) => /\.[cm]?[jt]sx?$/u.test(file)), [])
})

test('describes itself in all eight languages', async () => {
  const files = (await readdir(new URL('locale/', root))).toSorted()
  assert.deepEqual(files, ['de', 'en', 'es', 'fr', 'ja', 'pt', 'ru', 'zh'].map(locale => `${locale}.json`))
  for (const file of files) {
    const { meta } = JSON.parse(await read(`locale/${file}`))
    assert.ok(meta.title.trim() && meta.description.includes('DeepSeek Harness Atlas'), file)
  }
})
