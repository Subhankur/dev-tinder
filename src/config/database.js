const mongoose = require('mongoose')

const connectDB = async () => {
    try{
        await mongoose.connect('mongodb+srv://namastedev:1234@namastenode.3rmzbpt.mongodb.net/devTinder')
        console.log("MongoDB connected")
    } catch(err) {
        console.error("DB connection error:", err.message)
        throw err; 
    }

}

module.exports = connectDB