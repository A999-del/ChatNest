const express = require ("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.set("views" , path.join(__dirname, "views"));
app.set("view engine" , "ejs");
app.use(express.static(path.join(__dirname , "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

 
main().then(() => {console.log("connection succesfull")})
.catch(err => console.log(err));

async function main () {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


//Index Route
app.get("/chats" , async (req , res) => {
    
    let chats  = await Chat.find();
    console.log(chats);
    res.render("index.ejs" , { chats });
});

//New Route
app.get("/chats/new" , (req,res) => {
    res.render("new.ejs");
})


//create route 
app.post("/chats" , (req , res) =>{
    let  { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at : new Date()
    });

    newChat
    .save()
    .then((savedChat) => {
        console.log("chat was saved" , savedChat);
        res.redirect("/chats");
    })
    .catch((err) => {
        console.log(err);
        res.send("Error saving chat");
    });
    
   
});
    

//Edit Route 
app.get("/chats/:id/edit" , async (req , res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs" , {chat});
});

//update Route 
app.put("/chats/:id" , async(req,res) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(
        id,
        {msg: newMsg},
        {runValidators: true, new:true }
    );
    console.log(updatedChat);
    res.redirect("/chats");
});

//Destroy Route 
app.delete("/chats/:id" , async(req , res) => {
    let{id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
});


app.get("/" , (req , res) => {
    res.send("root is working");
});

app.listen(5501,() =>{
    console.log("server is listening on port 5501");
});