const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./Student");

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const students = await Student.find();

        console.log("All Students:", students);

    } catch (error) {
        console.log("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

main();