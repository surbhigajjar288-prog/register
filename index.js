const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json()); // POST data read karne ke liye

// MongoDB connect
mongoose.connect('mongodb://127.0.0.1:27017/registerDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model('User', userSchema);

// POST API
app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    const user = new User({
        name,
        email,
        password
    });

    await user.save();

    res.json({
        message: 'User Registered Successfully',
        data: user
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
