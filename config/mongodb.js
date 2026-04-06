const moongoose = require("mongoose");

exports.connectDB = async () => {
    try {
        await moongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB");
    } catch (err) {
        console.log(err);
    }
};