const taskModel = require('../models/tasks_Model');

const resolvers = {
    Query: {
        getAllTasks: () =>  taskModel.getAllTasks()
    },
    Mutation: {
        createTask: (_, {name}) => taskModel.createTask(name),
        updateTask: (_,{id, name}) => taskModel.updateTask(id,name),
        deleteTask: (_,{id}) => taskModel.deletedTask(id),
        completeTask: (_,{id}) => taskModel.completedTask(id)
    }
}

module.exports = resolvers;