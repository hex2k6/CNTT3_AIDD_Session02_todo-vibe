'use strict';
const fs = require('node:fs');
const path = require('node:path');
const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';
class UserError extends Error {}
function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (!data || !Array.isArray(data.tasks) || !Number.isInteger(data.nextId)) throw new Error('invalid shape');
    return data;
  } catch { throw new UserError('Không đọc được dữ liệu todos.json.'); }
}
function save(data) {
  const temp = `${DATA_FILE}.tmp`;
  try { fs.writeFileSync(temp, `${JSON.stringify(data, null, 2)}\n`, 'utf8'); fs.renameSync(temp, DATA_FILE); }
  catch { try { fs.rmSync(temp, { force: true }); } catch {} throw new UserError('Không lưu được dữ liệu việc.'); }
}
function parseId(value) {
  if (!/^\d+$/.test(String(value)) || Number(value) < 1) throw new UserError('Số việc không hợp lệ.');
  return Number(value);
}
function cleanTitle(value) {
  const title = String(value ?? '').trim();
  if (!title) throw new UserError('Tên việc không được rỗng.');
  return title;
}
function findTask(data, id) {
  const task = data.tasks.find(item => item.id === id);
  if (!task) throw new UserError(`Không có việc #${id}.`);
  return task;
}
function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}
function main(argv) {
  const [command, ...args] = argv;
  const data = load();
  let message;
  switch (command) {
    case 'add': {
      const words = [...args]; let due = null;
      const at = words.indexOf('--due');
      if (at >= 0) { due = words[at + 1]; if (!due || !isRealDate(due)) throw new UserError(`Ngày hạn không hợp lệ: "${due ?? ''}".`); words.splice(at, 2); }
      const title = cleanTitle(words.join(' '));
      const task = { id: data.nextId++, title, done: false, due };
      data.tasks.push(task); save(data); message = `Đã thêm #${task.id}: ${task.title}`; break;
    }
    case 'list':
      message = data.tasks.length ? [...data.tasks].sort((a,b)=>a.id-b.id).map(t => `#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${t.due ? ` (hạn ${t.due})` : ''}`).join('\n') : 'Chưa có việc nào.'; break;
    case 'done': {
      const task = findTask(data, parseId(args[0])); task.done = true; save(data); message = `Đã xong #${task.id}: ${task.title}`; break;
    }
    case 'rename': {
      const task = findTask(data, parseId(args[0])); task.title = cleanTitle(args.slice(1).join(' ')); save(data); message = `Đã đổi tên #${task.id}: ${task.title}`; break;
    }
    case 'delete': {
      const id = parseId(args[0]); const task = findTask(data, id); data.tasks = data.tasks.filter(t => t.id !== id); save(data); message = `Đã xóa #${task.id}: ${task.title}`; break;
    }
    default: throw new UserError(USAGE);
  }
  console.log(message);
}
try { main(process.argv.slice(2)); }
catch (error) { if (error instanceof UserError) { console.error(error.message); process.exitCode = 1; } else { console.error('Có lỗi khi xử lý việc.'); process.exitCode = 1; } }
