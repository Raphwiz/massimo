// Use the outstanding balance before this receipt, not the fee plan or payment amount.
export function automaticArrearsDue(balance) {
  const outstanding = Number(balance)
  return Number.isFinite(outstanding) ? Math.max(0, Math.round((outstanding - 20800) * 100) / 100) : 0
}
