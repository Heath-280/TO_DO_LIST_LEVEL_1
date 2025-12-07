const express = require("express");
const app = express();

const port = 8080;

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// In-memory notes storage
let notes = [];

// HOME PAGE
app.get("/", (req, res) => {
    res.render("home");
});

// SHOW ALL NOTES + FORM
app.get("/notes", (req, res) => {
    res.render("notes", { notes: notes });
});

// ADD NEW NOTE
app.post("/notes", (req, res) => {
    const text = req.body.noteText;

    if (text.trim() !== "") {
        notes.push({
            id: notes.length + 1,
            text: text
        });
    }

    res.redirect("/notes");
});

// DELETE NOTE
app.post("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id);
    notes = notes.filter(note => note.id !== id);
    res.redirect("/notes");
});

// START SERVER
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
