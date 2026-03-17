#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

function findSpecFiles(dir) {
  const results = []
  if (!fs.existsSync(dir)) return results
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      results.push(...findSpecFiles(full))
    } else if (e.isFile()) {
      if (full.endsWith('.spec.ts') || full.endsWith('.spec.tsx') || full.endsWith('.spec.js') || full.endsWith('.spec.jsx')) {
        results.push(full)
      }
    }
  }
  return results
}

async function main() {
  const testDir = process.env.PLAYWRIGHT_TEST_DIR || './tests/e2e'
  const shardCount = parseInt(process.env.SHARD_COUNT || '5', 10)
  const shardIndex = parseInt(process.env.SHARD_INDEX || process.argv[2] || '0', 10)
  const dryRun = !!process.env.DRY_RUN

  if (Number.isNaN(shardCount) || shardCount <= 0) {
    console.error('Invalid SHARD_COUNT:', process.env.SHARD_COUNT)
    process.exit(2)
  }
  if (Number.isNaN(shardIndex) || shardIndex < 0 || shardIndex >= shardCount) {
    console.error('Invalid SHARD_INDEX:', process.env.SHARD_INDEX)
    process.exit(2)
  }

  const allFiles = findSpecFiles(testDir).sort()
  console.log(`Found ${allFiles.length} spec file(s) under ${testDir}`)

  if (allFiles.length === 0) {
    console.log('No e2e spec files found. Exiting 0.')
    process.exit(0)
  }

  // simple round-robin distribution
  const filesForShard = allFiles.filter((_, i) => (i % shardCount) === shardIndex)
  console.log(`Shard ${shardIndex}/${shardCount} will run ${filesForShard.length} file(s)`) 
  filesForShard.forEach(f => console.log(' -', f))

  // Plan command — Playwright uses 1-based shard index
  const shardArg = `${shardIndex + 1}/${shardCount}`
  const baseCmd = ['npx', 'playwright', 'test', `--shard=${shardArg}`, '--project=chromium']
  const fallbackCmd = ['npx', 'playwright', 'test', '--project=chromium', ...filesForShard]

  if (dryRun) {
    console.log('\nDRY RUN: not executing Playwright')
    console.log('Planned primary command: ', baseCmd.join(' '))
    console.log('Planned fallback command: ', fallbackCmd.join(' '))
    process.exit(0)
  }

  // Try primary (built-in sharding)
  console.log('\nExecuting primary sharding command: ', baseCmd.join(' '))
  const r = spawnSync(baseCmd[0], baseCmd.slice(1), { stdio: 'inherit' })
  if (r.error) {
    console.warn('Primary shard command failed to start:', r.error)
  }
  if (r.status === 0) process.exit(0)

  // Fallback if primary failed or non-zero
  console.log('\nPrimary command failed with code', r.status, '\nFalling back to running subset of files directly')
  if (filesForShard.length === 0) {
    console.log('No files to run for this shard. Exiting 0.')
    process.exit(0)
  }
  console.log('Executing fallback command: ', fallbackCmd.join(' '))
  const r2 = spawnSync(fallbackCmd[0], fallbackCmd.slice(1), { stdio: 'inherit' })
  if (r2.error) {
    console.error('Fallback command failed to start:', r2.error)
  }
  process.exit(r2.status ?? 1)
}

main()
