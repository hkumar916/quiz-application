const express = require("express");
const app = express();
const port = 3010;
const mongoose = require("mongoose");
require("dotenv").config();
//const bookRouter = require("./routes/books.routes");
const questionRouter = require("./routes/questions.routes");
const cors = require('cors');

// Allow requests only from your frontend origin
app.use(cors({
  origin: 'http://localhost:3000'
}));

app.use(express.json());
//app.use("/books", bookRouter);
app.use("/questions", questionRouter);
app.listen(port, () => {
  console.log(`App Listing on Port ${port}`);
});

const connectionString = process.env.CONNECT_STRING;

mongoose
  .connect(connectionString)
  .then(() => console.log("Connected to Mongo DB ^_^"))
  .catch((error) => log(error));
