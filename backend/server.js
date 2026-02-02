const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/TaskManagerJarvis")
  .then(() => console.log("MongoDB Local Connected"))
  .catch(err => console.log("MongoDB Connection Error:", err));

// Sample route
const taskRouter = require('./routes/taskRotes');
app.use('/api/tasks', taskRouter);

app.listen(PORT, ()=>
{
    console.log(`Server is running on port ${PORT}`);
});