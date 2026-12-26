import { type Expense, approvalLimit, submit, reject } from "./expenses.ts"

const lunch = submit("Team lunch", 2_500)
const monitor = submit("Office monitor", 10_000)
const travel = submit("Business travel", 15_000)

function display(expense: Expense) {
  const reason = expense.rejectionReason ? " | " + expense.rejectionReason : ""
  console.log(expense.description, "|", expense.amount.toLocaleString("en-US"), "|", expense.status + reason)
}

console.log("Expenses of", approvalLimit.toLocaleString("en-US"), "or more require manager approval.\n")
for (const expense of [lunch, monitor, travel]) {
  display(expense)
}

console.log("\nManager decision")
reject(travel, "Missing receipt")
display(travel)
