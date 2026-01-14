const todoService = require("../services/todo.service");

const getAllTodos = async (req, res) => {
  try {
    const userId = req.user.userId;
    const todos = await todoService.getAllTodos(userId);
    res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failded to fetch todos",
    });
  }
};

const addTodo = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      userId: req.user.userId,
    };

    const newTodo = await todoService.addTodo(payload);
    res.status(201).json({
      success: true,
      message: "Todo created sucessfully",
      data: newTodo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "failed to add new todo",
    });
  }
};

const updateTodo = async (req, res) => {
  try {
    const userId = req.user.userId;
    // console.log("userid in update", userId);
    const id = req.params.id;
    const payload = {
      id,
      ...req.body,
    };

    const updateTodo = await todoService.updateTodo(payload, userId);

    res.status(200).json({
      success: true,
      message: "todo updated successfully",
      data: updateTodo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update todo",
    });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const userId = req.user.userId;
    // console.log("user id is in delete", userId);
    const result = await todoService.deleteTodo(id, userId);

    res.status(200).json({
      success: true,
      message: "deleted",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to delete todo",
    });
  }
};

const getDetail = async (req, res) => {
  try {
    const userId = req.user.userId;
    const id = req.params.id;
  
    const detail = await todoService.getDetail(userId, id);
    res.status(200).json({
      msg:"succesfull fetched details",
      data: detail
    })
  } catch (error) {
    res.status(200).json({
      message:error.message || "failed to get details"

    })
  }
};

module.exports = { getAllTodos, addTodo, updateTodo, deleteTodo, getDetail };
