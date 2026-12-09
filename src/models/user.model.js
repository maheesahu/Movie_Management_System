import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true,
        trim : true,
        minlength: 2,
        maxlength: 100
    },

    username : {
        type : String,
        required : true,
        trim : true,
        unique : true,
        minlength: 3,
        maxlength: 30
    },

    email : {
        type : String,
        required : true,
        lowercase : true,
        unique : true
    },

    hashPassword : {
        type : String,
        required : true,
    }

}, {

    timestamps : true

});

const handleDuplicateKeyError = function(error, doc, next) {
  if (error.name === 'MongoServerError' && error.code === 11000) {
    // Extract the field name (e.g., "email") and value
    const field = Object.keys(error.keyValue)[0];
    const value = error.keyValue[field];
    
    next(new Error(`The ${field} "${value}" is already taken.`));
  } else {
    next(error);
  }
};

userSchema.post('save', handleDuplicateKeyError);

const User = mongoose.model("user", userSchema);

export default User;