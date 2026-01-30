const express = require('express');
const TodosController = require(`../controllers/TodosController`)

const router = express.Router();
const todosController = new TodosController();

router.get("/todos", todosController.getTodos);
router.get("/todos/:id", todosController.getTodoById);
router.delete("/todos/:id", todosController.deleteTodo);
router.put("/todos/:id", todosController.updateTodo);
router.post("/todos", todosController.createTodo);


module.exports = router;
