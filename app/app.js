const express = require('express');
const todosRoutes = require(`./routes/todos.routes`);

const app = express();
app.use(express.json());
app.use(`/`, todosRoutes);


module.exports = app