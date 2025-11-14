const mongoose = require('mongoose');
const Chat = require("./models/chat")

main().then((res)=>{
    console.log("Server is working well");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

let allChat = [
{
    from: "Shiwani",
    to: "Saddam",
    msg: "Are you cofortable with me ?",
    created_at: new Date(), 
},
{
    from: "Nazeer",
    to: "Anusha",
    msg: "can you leave the crigerate ?",
    created_at: new Date(), 
},
{
    from: "Nafish",
    to: "Nafish",
    msg: "Yes, i will to ktm but ",
    created_at: new Date(), 
},
{
    from: "Abral",
    to: "Wasim",
    msg: "Bhai please some money ?",
    created_at: new Date(), 
},
{
    from: "abral",
    to: "sadab",
    msg: "have you beten this match ?",
    created_at: new Date(), 
},


]

Chat.insertMany(allChat);