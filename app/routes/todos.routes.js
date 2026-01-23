const express = require('express');
const TodosController = require(`../controllers/TodosController`)

const router = express.Router();
const todosController = new TodosController();

router.get("/todos", todosController.getTodos);


module.exports = router;
