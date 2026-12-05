// Fetch the better-sqlite3 prebuilt binary matching the installed Electron ABI.
// Replaces `electron-builder install-app-deps` (which insists on a node-gyp
// source build) — better-sqlite3 publishes official Electron prebuilds.
import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync, writeFileSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const bs3 = join(root, 'node_modules', 'better-sqlite3')
const electronVersion = JSON.parse(
  readFileSync(join(root, 'node_modules', 'electron', 'package.json'), 'utf-8')
).version

// better-sqlite3's own install script runs first and leaves a binary built for
// Node's ABI. electron-builder has npmRebuild off, so it would package that one
// and the app dies opening the database. Trust a binary only if this script
// fetched it for this Electron version (the stamp); otherwise replace it.
const release = join(bs3, 'build', 'Release')
const stamp = join(release, '.staaash-electron')
if (existsSync(join(release, 'better_sqlite3.node')) && existsSync(stamp) &&
    readFileSync(stamp, 'utf-8').trim() === electronVersion) {
  console.log(`[staaash] better_sqlite3.node already fetched for electron ${electronVersion}`)
  process.exit(0)
}
rmSync(join(bs3, 'build'), { recursive: true, force: true })

console.log(`[staaash] fetching better-sqlite3 prebuild for electron ${electronVersion}`)
execFileSync(
  join(root, 'node_modules', '.bin', 'prebuild-install'),
  ['-r', 'electron', '-t', electronVersion, '--verbose'],
  { cwd: bs3, stdio: 'inherit' }
)
writeFileSync(stamp, electronVersion + '\n')
