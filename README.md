# Todo CLI — AIDD Session 02

Todo command-line application built with Node.js built-ins only. See `HOP_DONG.md` for the app contract and `lab_guide.md` for the exercise brief.

## Run

```sh
node todo.js add "Đặt phòng họp"
node todo.js add "Gửi lịch demo" --due 2026-12-10
node todo.js list
node todo.js done 1
node todo.js rename 2 "Gửi lịch demo cho khách"
node todo.js delete 1
```

The app stores data in `todos.json` beside `todo.js`.

## Verify

```sh
node starter/kiem_thu/chay.js 3
node kiem_tra.mjs .
node phan_bien_ma_ai/chay_test.js phan_bien_ma_ai/todo-ai
node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai
```

The `phan_bien_ma_ai/todo-ai` directory is a separate Git repository for the code-review exercise.
