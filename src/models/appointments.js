import mongoose, {Schema, model} from "mongoose"

const appointmentsSchema = new Schema({
    userId:{
        type: mongoose.Types.ObjectId,
        ref: "Customers"
    },
    date:{
        type: Date
    },
    reason:{
        type: String
    },
    status:{
        type: String
    }
}, {
    timestamps: true,
    strict: false
})

export default model("Appointments", appointmentsSchema)