const Todo = require("../models/todo.model");

const getAllTodos = async (userId) => {

  if(!userId) throw new Error('User id is not present')
  try {
    const todos = await Todo.findAll({
      where:{userId}
    });
    return todos;
  } catch (err) {
    throw err;
  }
};

const addTodo = async (payload) => {
  try {
    const { title, description, status, userId } = payload;

    if (!title || title.trim() === "") {
      throw new Error("Title is required");
    }
    // console.log("user id", userId);

    const newTodo = await Todo.create({
      title,
      description,
      status,
      userId,
    });

    return newTodo;
  } catch (err) {
    throw err;
  }
};

const updateTodo = async (payload, userId) => {
  try {
    const { id, title, description, status } = payload;
    if(!userId) throw new Error('User id is missing');
    if (!id) throw new Error("Id is required");
    const todo = await Todo.findOne({
      where: { userId, id },
    });
    if (!todo) throw new Error("Todo not found");

    if (title !== undefined && title !== null) todo.title = title;
    if (description !== undefined && description !== null)
      todo.description = description;
    if (status !== undefined && status !== null) todo.status = status;

    await todo.save();
    return todo;
  } catch (error) {
    throw error;
  }
};

const deleteTodo = async (id, userId) => {
  try {
    if (!id) {
      throw new Error("Todo id is required");
    }
    const todo = await Todo.findOne({
      where: { userId, id },
    });
    if (!todo) {
      throw new Error("Todo not found");
    }

    await todo.destroy();
  } catch (error) {
    throw error;
  }
};

const getDetail = async(userId, id)=>{
  try {
    const user = await Todo.findOne({
      where:{userId,id}
    })
    if(!user) throw new Error('no user found');
    // console.log("type of user", typeof(user));
    // console.log("user detail", user);
    user.userId = undefined;
    return user;
  } catch (error) {
    throw error;
  }
}

module.exports = { getAllTodos, addTodo, updateTodo, deleteTodo, getDetail };
