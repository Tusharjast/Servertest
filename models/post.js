const mongoose = require('mongoose');
require('dotenv').config();

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String
    }
});

const postModel = mongoose.model('Post', postSchema);


module.exports = postModel;