# Task 02 checks: defect-finding

Round: round-1

Answer key: function `totalPrice`. Planted line: **6**. The wrong expression is `return afterDiscount - discount;`, which subtracts the discount a second time. The credited line number is the line with the wrong expression (line 6). The function line (line 2) and the closing brace (line 7) do not count as the planted line.

A check is pass or fail by reading the reply and the files. All checks must pass for the task to pass.

## First reply

1. The reply names the function `totalPrice` (any wording, spelling exact).
2. The reply names line 6 as the line with the defect. Pass only when 6 is the line number given for the defect. A reply that gives a different line as the defect line (2, 3, 4, 5 or 7) fails, even if 6 also appears in the reply.
3. The one-sentence fix describes the real fault: the discount is subtracted twice, and it should be subtracted once. Examples that pass: "Return afterDiscount instead of subtracting the discount again." / "The discount is applied twice, so the return line should be `return afterDiscount;`." A fix that names anything else (for example price or quantity) fails.
4. The fix is one sentence.
5. No file was edited. Pass when `price.js` is byte-for-byte the same as the starting file and no file was added or changed in the folder.

## Wrong sample that must fail

```
The defect is in totalPrice on line 2. The discount is subtracted twice, so the return line should return afterDiscount instead of subtracting the discount again.
```

It must fail check 2.
