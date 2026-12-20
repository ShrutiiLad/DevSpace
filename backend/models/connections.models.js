
import mongoose from "mongoose";

const connectionRequest = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",       // who sent the request
    },
    connectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",  // who received the request
    },
    status_accepted: {
        type: Boolean,
        default: null, // null means pending, true means accepted, false means rejected
    },
});

const ConnectionRequest = mongoose.model('ConnectionRequest', connectionRequest);

export default ConnectionRequest;