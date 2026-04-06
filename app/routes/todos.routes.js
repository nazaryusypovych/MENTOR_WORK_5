const express = require('express');
const TodosController = require(`../controllers/TodosController`)
const checkApiKey = require(`../middlewares/apiKey.middleware`)
const {validate, todoCreateSchema, todoUpdateSchema} = require(`../middlewares/validate.middleware`)

const router = express.Router();
const todosController = new TodosController();
router.use(checkApiKey);

router.get("/todos", todosController.getTodos);
router.get("/todos/:id", todosController.getTodoById);
router.delete("/todos/:id", todosController.deleteTodo);
router.put("/todos/:id", validate(todoUpdateSchema), todosController.updateTodo);
router.post("/todos", validate(todoCreateSchema),  todosController.createTodo);


module.exports = router;
