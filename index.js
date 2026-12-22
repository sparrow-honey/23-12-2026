require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const PORT = process.env.PORT || 8080;
const uri = process.env.MONGO_URI;
const app = express();
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();


const messagesCollection = mongoose.connection.collection('messages');

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));



const messageSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const Message = mongoose.model('Message', messageSchema);


async function connectDB() {
    try {
        await mongoose.connect(uri, {
            dbName: process.env.DATABASE_NAME
        });

        console.log("MongoDB Connected Successfully!");
    } 
    catch (error) {
        console.log("MongoDB Connection Failed:", error);
    }
}

app.get('/', (req, res) => {
    res.render('index',{msg: null});
});

app.get('/dash2', (req, res) => {
    res.render('dash2', { username: req.query.username });
});

app.get('/message', async (req, res) => {

    console.log("Username from URL:", req.query.username);
res.render('message', { username: req.query.username });
});


app.post('/pass', (req, res) => {
    const username = req.body.password;

    if (username == "boogiewasbetter" || username == "damn") {
        return res.render('dashboard', {
            username: username
        });
    }

    res.render('index', { msg: 'Incorrect password' });
});

app.post('/message', async (req, res) => {
    try {
        const username = req.body.username;
        const message = req.body.message;
        console.log("POST DATA:", req.body);
        const newMessage = new Message({
            username: username,
            message: message
        });

        await newMessage.save();

        res.render('dashboard', { username: username });

    } catch (error) {
        console.log(error);
        res.status(500).send("Error saving message");
    }
});

app.get('/back', async (req, res) => {
    res.render('dashboard', { username: req.query.username });
});  



async function connectDB() {
    try {
        await mongoose.connect(uri, {
            dbName: process.env.DATABASE_NAME
        });

        console.log("MongoDB Connected Successfully!");
    } 
    catch (error) {
        console.log("MongoDB Connection Failed:", error);
        process.exit(1);
    }
}

connectDB().then(() => {
    app.listen(PORT,'0.0.0.0', () => {
        console.log("SERVER HAS STARTED.");
    });
});