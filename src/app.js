const express  = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.post("/signup", async (req, res) => {
    // Creasting a new instance of the user model 
    const user = new User({
        firstName: "Santoshi",
        lastName: "Waghmare",
        emailId: "santoshi@gmail.com",
        password: "santoshi@123",
        age: 32,
        gender: "female",

    });
    try{
        await user.save();
        res.send("User added successfully ! ");
    }catch(err){
        res.status(400).send("Error saving the user");
    }
});

connectDB().then(()=> {
        console.log("Database connection established...");
        app.listen(7777, () => {
            console.log("Sever is successfully listening on port 7777 ...");    
        });
    }).catch((err)=> {
        console.error("Database connection error");
        // console.log(err);
        
    });