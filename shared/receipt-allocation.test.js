import assert from 'node:assert/strict'
import { test } from 'node:test'
import { automaticArrearsDue } from './receipt-allocation.js'

test('only a balance of KES 20,800 requires automatic arrears', () => {
  for (const balance of [20800, '20800', '20800.00']) {
    assert.equal(automaticArrearsDue(balance), 20800)
  }
  for (const balance of [null, undefined, 0, -100, 5000, 20799.99, 20800.01, 25000]) {
    assert.equal(automaticArrearsDue(balance), 0)
  }
})

test('partial and excess payments leave the correct amount for vote heads', () => {
  for (const [balance, payment, expectedArrears, expectedManual] of [
    [20800, 5000, 5000, 0],
    [20800, 20800, 20800, 0],
    [20800, 25000, 20800, 4200],
    [15800, 5000, 0, 5000],
    [0, 5000, 0, 5000],
    [25000, 5000, 0, 5000],
  ]) {
    const arrears = Math.min(payment, automaticArrearsDue(balance))
    assert.equal(arrears, expectedArrears)
    assert.equal(payment - arrears, expectedManual)
  }
})
