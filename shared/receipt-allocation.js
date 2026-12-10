// Arrears are the portion of the outstanding balance above the learner's current fee plan.
export function automaticArrearsDue(balance, feePlanAmount) {
  const outstanding = Number(balance)
  const threshold = Number(feePlanAmount)
  return feePlanAmount !== null && feePlanAmount !== undefined && feePlanAmount !== '' && Number.isFinite(outstanding) && Number.isFinite(threshold) && threshold >= 0
    ? Math.max(0, Math.round((outstanding - threshold) * 100) / 100)
    : 0
}
