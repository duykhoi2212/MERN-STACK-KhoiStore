const express = require("express");
const dotenv = require("dotenv");
const req = require("express/lib/request");
const res = require("express/lib/response");
const mongoose = require("mongoose");
const routes = require('./routes');
const cookieParser = require('cookie-parser')
const bodyParser = require("body-parser");
const cors = require("cors");
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;


// app.use(cors())
app.use(cors({
  origin: 'http://localhost:3000',  // Đúng domain frontend
  credentials: true             // Bắt buộc để cho phép gửi cookie
}));
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));
app.use(bodyParser.json())
app.use(cookieParser())

routes(app);
console.log('process.env.MONGO_DB', process.env.MONGO_DB)
mongoose.connect(`${process.env.MONGO_DB}`)
    .then(() => {
        console.log('Connect DB success!');
    })
    .catch((err) => {
        console.error('Database connection error:', err);
    });

app.get('/', (req, res) => {
    res.send('Backend server is running!');
});

app.listen(port, () => {
    console.log("Server is running on port:", port);
});
