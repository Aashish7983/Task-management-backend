const Todo = require('./todo.model');
const {RegisterUser} = require('./userRegister.model');

RegisterUser.hasMany(Todo, {
    foreignKey:"userId",
    onDelete:"CASCADE"
})

Todo.belongsTo(RegisterUser,{
    foreignKey:"userId"
})

module.exports ={
    Todo, RegisterUser
}