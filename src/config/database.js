const mongoose = require("mongoose");
const dns=require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
await mongoose.connect("mongodb+srv://waghmare22akshay_db_user:NamasteDev@nodejsdevtinder.wyo7rag.mongodb.net/devTinder");
};

module.exports = connectDB;