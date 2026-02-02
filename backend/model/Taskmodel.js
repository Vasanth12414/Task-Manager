const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
    dueDate: {
        type: Date, 
        required: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const Task = mongoose.model('Task', TaskSchema);

module.exports = Task;