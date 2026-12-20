import mongoose from "mongoose";

import User from "./user.models.js";

const educationSchema = new mongoose.Schema({
    school: {
        type: String,
        required: true
    },
    degree: {
        type: String,
        required: true
    },
    fieldOfStudy: {
        type: String,
        required: true
    }
});

const workSchema = new mongoose.Schema({
    company: {
        type: String,   
        default: '',
    },
    position: {
        type: String,
        default: '',
    },
    years: {
        type: Number,
        default: 0,
    }
});

const ProfileSchema = new mongoose.Schema({
    UserId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    bio: {
        type: String,
        default: '' 
    },
    currentPost:{
        type: String,
        default: ''
    },
    pastWork: 
    {
        type: [workSchema],
        default: []
    },
    education: {
        type: [educationSchema],
        default: []
    }
});

const Profile = mongoose.model('Profile', ProfileSchema);

export default Profile; 