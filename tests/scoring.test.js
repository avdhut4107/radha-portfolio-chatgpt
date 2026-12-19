import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getGame, winner } from '../src/scoring.js'

test('Rally scoring and undo restore the server and score', () => {
  assert.deepEqual(getGame([]), { score: [0, 0], server: 0, won: null })
  const points = [0, 0, 1, 1, 0]
  assert.deepEqual(getGame(points), { score: [3, 2], server: 0, won: null })
  assert.deepEqual(getGame(points.slice(0, -1)), { score: [2, 2], server: 1, won: null })
})
test('First to 21, win by two with a 30 point cap', () => {
  assert.equal(winner(20, 0), null)
  assert.equal(winner(21, 19), 0)
  assert.equal(winner(21, 20), null)
  assert.equal(winner(20, 22), 1)
  assert.equal(winner(29, 29), null)
  assert.equal(winner(29, 30), 1)
})
