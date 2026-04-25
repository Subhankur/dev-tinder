const express = require('express')
const connectDB = require('./config/database')
const User = require('./models/user');
const app = express();

const PORT = 7777

const x = (async() => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`)
        })
    } catch {
        console.log('Something went wrong while connecting to db')
        process.exit(1)
    }
})()

app.post('/signup', async (req, res) => {
    try {
        const user = new User({
            firstName: 'Subhankur',
            lastName: 'Chakrabarty',
            email: 'subhankur@gmail.com',
            password: 'subhankur123',
            gender: 'Male',
            age: 29
        })

        await user.save()
        res.send('User created successfully')
    }
    catch {
        res.status(500).send('Failed to save user.')
    }
})

