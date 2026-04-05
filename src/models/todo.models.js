import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
    Title: {
        type: String,
        required: true
    },
    Description: {
        type: String,
        required: true
    },
    User: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
},{
    timestamps: true
}); 

const Todo = mongoose.model('Todo', TodoSchema);

export default Todo;