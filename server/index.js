const express = require("express");
const path = require("path");

const app = express();
app.use(express.json()); // for parsing application/json
app.use(express.static("public"));
const port = 4000;

/* 
Basic Routing

Routing refers to how an application responds to client requests to specific endpoints (URIs) using different HTTP methods (GET, POST, PUT, DELETE, etc.).

Express provides simple methods to define routes that correspond to HTTP methods:

    app.get() - Handle GET requests
    app.post() - Handle POST requests
    app.put() - Handle PUT requests
    app.delete() - Handle DELETE requests
    app.all() - Handle all HTTP methods

*/

// Respond to GET request on the root route
app.get("/", (req, res) => {
  res.send("POORVI LOVES KRISHNA");
});

// Respond to GET request on the /about route
app.get("/about", (req, res) => {
  res.send("About page");
});

app.put("/about/:id", (req, res) => {
  const id = req.params.id;
  console.log(id);
  res.send("Updated");
});

app.get("/search", (req, res) => {
  // Access query parameters using req.query
  const { q, category } = req.query;
  console.log(req.query);
  res.send(`Search query: ${q}, Category: ${category || "none"}`);
});

const logger = (req, res, next) => {
  console.log("First");
  next();
};

const protected = (req, res, next) => {
  const userLogin = {
    isLogin: true,
    username: "Krishna",
  };

  if (userLogin.isLogin) {
    next();
  } else {
    return res.send({ message: "login before" });
  }
};
app.use(logger);

app.use(protected);
// Respond to POST request on the root route
app.post("/", (req, res) => {
  res.send("POST request to the homepage");
});

app.post("/user", (req, res) => {
  const userData = req.body;
  console.log(userData);
  console.log(`Recived name: ${userData.name}`);
  console.log(userData.age);

  res.status(201).json({
    message: "User Data found",
    user: userData,
  });
});
// Catch all other routes

// ! Server Static Files - NodeJS server to serve any file type

app.get("/poorvi", (req, res) => {
  console.log(__dirname);
  res.send(path.join(__dirname, "public", "/index.html"));
});

app.all("/{*splat}", (req, res) => {
  res.status(404).send("404 - Page not found");
});

app.listen(port, function () {
  console.log(`Server Is Running at port ${port}`);
});
