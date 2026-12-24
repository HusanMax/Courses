const mongoose = require("mongoose")

async function connectDB() {
    try {
        await mongoose.connect(process.env.DATABASE_URL)
        console.log("Databaza Ulandi");
        
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }
}

module.exports = connectDB