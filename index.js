const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

let blogs = [
  { title: "First Blog", content: "This is the first blog post.", author: "Aldrich" },
  { title: "Second Blog", content: "This is the second blog post.", author: "Aldrich"},
  { title: "Third Blog", content: "This is the third blog post.", author: "Aldrich"}
];

let users = [];

// Middleware
// ejs template
app.set("view engine", "ejs");
// a folder where to locate ejs files
app.set("views", path.join(__dirname, "views"));
// Serves static files (CSS, JS, images) from the public folder.
app.use(express.static(path.join(__dirname, "public")));
// Parses incoming data from form
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.render("index", { blogs, user: null });
});

app.get("/register", (req, res) => {
  res.render("register", { message: null });
});

app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.render("register", { message: "User already exists!" });
  }

  users.push({ name, email, password });
  console.log("Registered Users:", users);

  res.render("login", { message: "Registration successful!" });
});

app.get("/login", (req, res) => {
  res.render("login", { message: null });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.render("login", { message: "Invalid email or password" });
  }

  res.render("index", { blogs, user });
});

app.get("/insert", (req, res) => {
  res.render("insert", { message: null });
});

app.post("/insert", (req, res) => {
  const { title, content, author } = req.body;

  blogs.unshift({
    title,
    content,
    author
  });
  res.render("index", { blogs, user: { name: author } });
});

// Start server
app.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});