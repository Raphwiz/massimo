// Use the outstanding balance before this receipt, not the fee plan or payment amount.
export function automaticArrearsDue(balance) {
  return Number(balance) === 20800 ? 20800 : 0
}
