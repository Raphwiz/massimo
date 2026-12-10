import assert from 'node:assert/strict'
import { test } from 'node:test'
import { automaticArrearsDue } from './receipt-allocation.js'

test('only the balance above the applicable fee plan is automatic arrears', () => {
  for (const [balance, feePlan, expected] of [[20900, 20800, 100], [16000, 15500, 500], [9000, 8150, 850], [12000, 10150, 1850], [14000, 13500, 500]]) {
    assert.equal(automaticArrearsDue(balance, feePlan), expected)
  }
  for (const [balance, feePlan] of [[8150,8150],[10150,10150],[13500,13500],[15500,15500],[20800,20800],[5000,8150],[20000,null]]) {
    assert.equal(automaticArrearsDue(balance, feePlan), 0)
  }
})

test('partial and excess payments leave the correct amount for vote heads', () => {
  for (const [balance, feePlan, payment, expectedArrears, expectedManual] of [
    [20800, 20800, 5000, 0, 5000],
    [20900, 20800, 50, 50, 0],
    [16000, 15500, 1000, 500, 500],
    [9000, 8150, 5000, 850, 4150],
    [12000, 10150, 5000, 1850, 3150],
    [14000, 13500, 5000, 500, 4500],
    [25000, 20800, 5000, 4200, 800],
  ]) {
    const arrears = Math.min(payment, automaticArrearsDue(balance, feePlan))
    assert.equal(arrears, expectedArrears)
    assert.equal(payment - arrears, expectedManual)
  }
})
