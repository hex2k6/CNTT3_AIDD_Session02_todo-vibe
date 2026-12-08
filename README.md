# Todo CLI — AIDD Session 02

Todo command-line application built with Node.js built-ins only. See `HOP_DONG.md` for the app contract. The exercise brief and test suite are supplied separately in the S02_lab package.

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

## Verify with the supplied lab files

From this repository directory, with the lab's `starter` directory and `kiem_tra.mjs` alongside it:

```sh
node ../starter/kiem_thu/chay.js 3
node ../kiem_tra.mjs todo-vibe
```

The code review exercise is a separate repository under `phan_bien_ma_ai/todo-ai` in the lab materials.
