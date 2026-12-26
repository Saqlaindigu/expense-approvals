import test from "node:test"
import assert from "node:assert/strict"
import { submit, reject } from "./expenses.ts"

test("below the limit, approval is automatic", () => {
  assert.equal(submit("Team lunch", 9_999).status, "Approved")
})

test("above the limit, a manager must review", () => {
  assert.equal(submit("Business travel", 10_001).status, "Pending")
})

// Enable this policy check in Mission 2 to reproduce the reported issue.
test.skip("exactly at the limit, a manager must review", () => {
  assert.equal(submit("Office monitor", 10_000).status, "Pending")
})

test("a manager can reject a pending expense", () => {
  const expense = submit("Business travel", 15_000)
  reject(expense)
  assert.equal(expense.status, "Rejected")
})
