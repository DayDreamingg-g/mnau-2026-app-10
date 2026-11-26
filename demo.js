const mongoose = require('mongoose');
const tasks = require('./controllers/TaskController');
async function main() {
  await mongoose.connect(process.env.DB_URI || 'mongodb://127.0.0.1:27017/tasks_practice');
  const task = await tasks.createTask({title:'Перевірити список',priority:2});
  try {
    console.log(await tasks.getAllTasks());
    console.log(await tasks.getTaskById(task.id));
    console.log(await tasks.updateTask(task.id,{priority:3}));
    console.log(await tasks.markAsCompleted(task.id));
    console.log(await tasks.getTasksByStatus('completed'));
    console.log(await tasks.getTasksSummary());
  } finally {
    console.log(await tasks.deleteTask(task.id));
  }
}
main().catch(e => {console.error(e.message); process.exitCode=1;}).finally(() => mongoose.disconnect());
