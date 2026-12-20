//// Keeping comments in a separate model to maintain separation of concerns.
// This avoids unnecessary changes to the existing posts model
// and makes future maintenance easier.


import mongoose from "mongoose";
import { use } from "react";

const CommentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"

    },
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post"
    },  
    body: {
        type: String,
        required: true
    }
});

const Comment = mongoose.model('Comment', CommentSchema);

export default Comment;