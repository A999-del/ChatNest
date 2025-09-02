const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
main().then(() => {console.log("connection succesfull")})
.catch(err => console.log(err));

async function main () {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
    from:"Ankita",
    to:"Jenny",
    msg: "send me your exam sheets",
    created_at: new Date()
},
{
    from: "Jayesh",
    to: "preeti",
    msg: "Send me notes for exam",
    created_at: new Date(),
},
{
     from: "Ankita",
    to: "preeti",
    msg: "teach me js callbacks",
    created_at: new Date(),
},
{
     from: "Jayesh",
    to: "preeti",
    msg:"all the best!",
    created_at: new Date(),
},
{
     from: "Jay",
    to: "reamesh",
    msg: "bring me some fruits",
    created_at: new Date(),
},
{ from: "Peter",
    to: "Tony",
    msg: "you are the best!",
    created_at: new Date(),
},
];
Chat.insertMany(allChats);