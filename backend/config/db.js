import mongoose from "mongoose";


const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/krikbuzz-live`)
        console.log("MongoDB Connected successfully")
    } catch (error) {
        console.log("MongoDB connection Failed", error)
    }
}

export default connectDB