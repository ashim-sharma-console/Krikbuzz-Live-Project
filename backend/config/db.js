import mongoose from "mongoose";

let connectionPromise;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (mongoose.connection.readyState === 2) {
        return connectionPromise || mongoose.connection.asPromise();
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing");
    }

    connectionPromise = mongoose.connect(process.env.MONGO_URI, {
        dbName: "krikbuzz-live"
    })
        .then(() => {
            console.log("MongoDB Connected successfully");
            return mongoose.connection;
        })
        .catch((error) => {
            console.error("MongoDB connection failed:", error);
            throw error;
        })
        .finally(() => {
            connectionPromise = undefined;
        });

    return connectionPromise;
};

export default connectDB