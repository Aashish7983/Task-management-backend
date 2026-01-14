const express = require('express');
const router = express.Router();


const todoController = require('../controller/todo.controller');

router.get('/', todoController.getAllTodos);
router.post('/add', todoController.addTodo);
router.post('/update/:id', todoController.updateTodo);
router.post('/deleteTodo/:id', todoController.deleteTodo);
router.post('/detail/:id', todoController.getDetail)
module.exports=router;