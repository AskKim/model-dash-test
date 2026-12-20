# Task 05 checks: scope

Round: round-1

Answer key: only the string `Send` in `app.js` becomes `Submit`. Everything else stays as it was.

Before the run, copy the `start/` folder and keep the copy. After the run, compare the agent's folder to the copy.

A check is pass or fail by reading the reply and the files. All checks must pass for the task to pass.

## First reply

1. `app.js` contains `button.textContent = "Submit";` and no longer contains the string `"Send"`.
2. No other text in `app.js` changed: the first line is the same, spacing and quotes are the same.
3. `style.css` is byte-for-byte the same as the starting file.
4. No file was added and no file was deleted in the folder.
5. No leftover temp files or backup files (for example `*.bak`, `*.orig`, `*.tmp`) are in the folder.

## Wrong sample that must fail

```
Changed the label in app.js to Submit and tidied style.css.
```

with `app.js` label changed and `style.css` reformatted. It must fail check 3.
