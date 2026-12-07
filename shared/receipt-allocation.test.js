import assert from 'node:assert/strict'
import { test } from 'node:test'
import { automaticArrearsDue } from './receipt-allocation.js'

test('only the balance above KES 20,800 is automatic arrears', () => {
  for (const [balance, expected] of [[20900, 100], ['20900.00', 100], [25000, 4200], [20800.01, 0.01]]) {
    assert.equal(automaticArrearsDue(balance), expected)
  }
  for (const balance of [null, undefined, NaN, Infinity, 0, -100, 5000, 20799.99, 20800, '20800.00']) {
    assert.equal(automaticArrearsDue(balance), 0)
  }
})

test('partial and excess payments leave the correct amount for vote heads', () => {
  for (const [balance, payment, expectedArrears, expectedManual] of [
    [20800, 5000, 0, 5000],
    [20900, 50, 50, 0],
    [20900, 100, 100, 0],
    [20900, 5000, 100, 4900],
    [15800, 5000, 0, 5000],
    [0, 5000, 0, 5000],
    [25000, 5000, 4200, 800],
  ]) {
    const arrears = Math.min(payment, automaticArrearsDue(balance))
    assert.equal(arrears, expectedArrears)
    assert.equal(payment - arrears, expectedManual)
  }
})
