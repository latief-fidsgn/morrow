// Run: node scripts/openStatus.check.ts
import assert from 'node:assert/strict'
import { nowIn, openStatus } from '../src/lib/openStatus.ts'

const hours = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '22:00' },
  { days: ['Saturday', 'Sunday'], opens: '08:00', closes: '23:00' },
]

assert.deepEqual(openStatus(hours, 'Monday', 7 * 60 + 59), { open: false, label: 'Lagi tutup · buka 08.00' })
assert.deepEqual(openStatus(hours, 'Monday', 8 * 60), { open: true, label: 'Lagi buka · tutup 22.00' })
assert.deepEqual(openStatus(hours, 'Friday', 22 * 60), { open: false, label: 'Lagi tutup · buka 08.00' })
assert.deepEqual(openStatus(hours, 'Saturday', 22 * 60 + 30), { open: true, label: 'Lagi buka · tutup 23.00' })
// 2026-12-05 15:30 UTC is Saturday 22:30 in Jakarta (UTC+7).
assert.deepEqual(nowIn('Asia/Jakarta', new Date('2026-12-05T15:30:00Z')), { day: 'Saturday', minutes: 22 * 60 + 30 })
console.log('openStatus: ok')
