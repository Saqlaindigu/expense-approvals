export const approvalLimit = 10_000

export type Expense = {
  description: string
  amount: number
  rejectionReason?: string
  status: "Pending" | "Approved" | "Rejected"
}

export function submit(description: string, amount: number): Expense {
  return {
    description,
    amount,
    status: amount >= approvalLimit ? "Pending" : "Approved",
  }
}

function requirePending(expense: Expense) {
  if (expense.status !== "Pending") {
    throw new Error("Only pending expenses can be reviewed")
  }
}

export function approve(expense: Expense) {
  requirePending(expense)
  expense.status = "Approved"
}

export function reject(expense: Expense, reason: string) {
  requirePending(expense)
  expense.status = "Rejected"
  expense.rejectionReason = reason
}
