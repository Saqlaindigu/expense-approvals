import test from "node:test"
import assert from "node:assert/strict"
import { submit, reject } from "./expenses.ts"

test("below the limit, approval is automatic", () => {
  assert.equal(submit("Team lunch", 9_999).status, "Approved")
})

test("above the limit, a manager must review", () => {
  assert.equal(submit("Business travel", 10_001).status, "Pending")
})

test("exactly at the limit, a manager must review", () => {
  assert.equal(submit("Office monitor", 10_000).status, "Pending")
})

test("a manager can reject a pending expense", () => {
  const expense = submit("Business travel", 15_000)
  reject(expense, "Missing receipt")
  assert.equal(expense.status, "Rejected")
})

test("a rejected expense keeps the manager’s reason", () => {
  const expense = submit("Business travel", 12_000)
  reject(expense, "Duplicate claim")
  assert.equal(expense.rejectionReason, "Duplicate claim")
})
