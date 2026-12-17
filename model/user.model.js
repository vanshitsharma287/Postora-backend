const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    firstName: {
        type:String,
        required:true
    },
    lastName: {
        type:String,
        required:true
    },
    email: {
        type:String,
        required:true,
        unique:true
    },
    password: {
        type:String,
        required:true
    },
    isActive: {
        type:Boolean,
        default:true
    },
    loginCount: {
        type:Number,
        default:0
    }
    
}, {timestamps: true});

const User = mongoose.model("users", userSchema);
module.exports = User;
