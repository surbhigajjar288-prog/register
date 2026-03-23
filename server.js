const express = require("express");
const mongoose = require("mongoose");



const app = express();


app.use(express.json());
mongoose.connect("mongodb://localhost:27017/mydatabase");



const db = mongoose.connection;
db.on("error", (error) =>
    console.error("Db is not connected", error));

db.once("open", () =>
    console.log("database created successfully")
)
const registerRoutes = require("./routes/registerRoutes");
app.use("/api", registerRoutes)

const loginRoutes = require("./routes/loginRoutes");
app.use("/api", loginRoutes)


app.listen(4000, () =>
    console.log("server started on port 3000"));