// server.js
//Basially everything for handling
// The index.html will call this file basically which this file will call teh sql db for it accordingly
//There was an example involving modularity, but shouldn't need, since will involve simple buttons handling everything

//Using a rest api design is recomended

//https://www.w3schools.com/nodejs/nodejs_mysql_insert.asp
//Using express, since apparently it makes it so it routes stuff from plugin to node.js to db easier instead of coding more
//https://www.w3schools.com/nodejs/nodejs_express.asp

//// Respond to GET request on the root route
//Format for writing it out
// app.get('/', (req, res) => {
//   res.send('GET request to the homepage');
// });

// // Respond to POST request on the root route
// app.post('/', (req, res) => {
//   res.send('POST request to the homepage');
// });

//setting up stuff that will be used
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

//MySQL connection and perms. 
// Make sure to comment it out
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Your PASSWORD", //Change to whatever your password is
  database: "study_creatures" //Change to db name if changed
});

//Error if connection fails
db.connect((err) => {
  if (err) {
    console.error("Failed to connect to MySQL:", err.message);
    process.exit(1);
  }
  console.log("Connected to MySQL successfully.");
});

app.listen(3000, () => console.log("The server Is on http://localhost:3000"));

//The directory pathing into the public folder
//Used since dont wnat to show sensitive info/is a good coding practice
const path = require("path");
app.use(express.static(path.join(__dirname, "Public")));

//So what is it that wants to show now with the front end
//Will hardcode for now
//Format of request and response in parameters

//We want creature info with it
//Image will be done by having the /"URL FOR IMAGE here". It will be from the images file, and will be alr in frontend
//Same name will call it here is the idea. 
app.get("/creatures", (req, res) => {
  db.query(`SELECT Name, Type, FROM creature
    
    `    
  )
});

//Speech
//Simple text appear in the box. Will try to make it random
app.get("/speech", (req, res) => {
  

});

//Item
//Will have two features.
// 1. Update the hunger bar thing if food is preseed
// 2. Showing an image pop up to put it on the creature. Might just update the png with a hat on tbh
app.get("/item", (req, res) => {
  

});

//That will be it for now when testing/all I can do within the timem.