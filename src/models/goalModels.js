import mongoose from "mongoose";

const goalSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    status: {
        type:String,
        enum:[ 'pending' , 'completed'],
        default: 'pending'  
    }
},{
    timestamps: true
})
const Goal = mongoose.model('Goal', goalSchema)
export default Goal