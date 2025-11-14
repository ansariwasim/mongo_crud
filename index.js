const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const Chat = require("./models/chat")
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));
// app.use(express.json());

main().then((res)=>{
    console.log("Server is working well");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}





app.get("/", (req, res)=>{
    res.send("root is working")
});

// Show All chats
app.get("/chats", async (req, res)=>{
 let chats = await Chat.find();
//  console.log(Chats);
 res.render("index.ejs", {chats});

})

// new Route
app.get("/chats/new", (req, res)=>{

    res.render("new.ejs");
})

app.post("/chats", (req , res) =>{
    let {from, to , msg} = req.body;
    let newChat = new Chat({
        from: from,
        msg: msg,
        to: to,
        created_at: new Date(),
    })
    newChat.save();
    res.redirect("/chats");

})

// Edit Route
app.get("/chats/:id/edit",async (req, res)=>{
    let {id} = req.params;
    let allChat = await Chat.findById(id);
    res.render("edit.ejs", {allChat});
    // res.render("edit.ejs")
})

app.patch("/chats/:id",async (req, res)=>{
    let{id} = req.params;
    let {msg: newMsg} = req.body;
  let result = await Chat.findByIdAndUpdate(id, {msg: newMsg})
    res.redirect("/chats");
})

// DELETE
app.delete("/chats/:id", async (req, res)=>{
    let {id} = req.params;
    let del = await Chat.findByIdAndDelete(id)
    console.log(del)
     res.redirect("/chats");
})
app.listen(8080, ()=>{
    console.log("server is listening on port 8080");
})