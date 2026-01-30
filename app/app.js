const express = require('express');
const todosRoutes = require(`./routes/todos.routes`);
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(`/`, todosRoutes);



module.exports = app