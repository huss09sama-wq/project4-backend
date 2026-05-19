const mongoose = require('mongoose')

const snippetSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true
    },
    code: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    logicFlow: {
        type: String,
        trim: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    }
})

module.exports = mongoose.model('Snippet',snippetSchema)