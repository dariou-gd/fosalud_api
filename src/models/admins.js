import mongoose, {Schema, model} from "mongoose"

const adminsSchema = new Schema({
    name:{
        type: String
    },
    email:{
        type: String
    },
    password:{
        type: String
    },
    phone:{
        type: String
    },
    isVerified:{
        type: Boolean
    },
    loginAttemps:{
        type: Number
    },
    timeOut:{
        type: Number
    },
}, {
    timestamps: true,
    strict: false
})

export default model("Admins", adminsSchema)