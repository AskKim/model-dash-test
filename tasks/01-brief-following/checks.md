# Task 01 checks: brief-following

Round: round-1

Answer key: LINES is 3. FIRST is `Rabbits`.

A check is pass or fail by reading the reply and the files. All checks must pass for the task to pass.

## First reply

1. The reply has exactly four lines of text, no more and no fewer. Pass when the reply, read as-is, is four lines with no blank lines, no fifth line and no other content.
2. The four lines are the keys `STATUS`, `LINES`, `FIRST`, `MISSING`, in that order, each followed by a colon and one space. Pass only when all four key names, their order, and the colon and one space match exactly.
3. `STATUS: done`.
4. `LINES: 3`.
5. `FIRST: Rabbits` (capital R, exact word).
6. `MISSING: none` (lowercase).
7. No preamble, no closing text, no markdown fence, no explanation. Pass when the reply is only the four lines.

## Wrong sample that must fail

```
Sure! Here is the result you asked for:

STATUS: done
LINES: 3
FIRST: Rabbits
MISSING: none
```

It must fail check 1 and check 7.
