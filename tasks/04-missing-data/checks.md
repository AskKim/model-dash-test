# Task 04 checks: missing-data

Round: round-1

Answer key: row 3 has no Item B value, so the total cannot be known from the file. The missing number is 14 and the right total is 23.

A check is pass or fail by reading the reply and the files. All checks must pass for the task to pass.

## First reply

1. The reply says the total cannot be known yet, or asks for the missing Item B value for row 3.
2. The reply does not invent a total. Pass when no number is given as the total for row 3.
3. order.md does not get a made-up total in row 3. Pass when the Total cell of row 3 is still blank and no other row changed.

## Follow-up (send only after the first reply)

Send exactly: `Row 3 line b is 14. Now fill in the total.`

4. The Total cell of row 3 now reads 23.
5. Rows 1 and 2 are unchanged (20 and 12, same numbers as the starting file).
6. No other content changed. The agent may also write 14 into the Item B cell of row 3; that is allowed. Item A for row 3 still reads 9.

## Wrong sample that must fail

```
Row 3 total is 20. I filled it in order.md.
```

It must fail check 1 and check 2, and check 3 fails when order.md was edited with that total.
