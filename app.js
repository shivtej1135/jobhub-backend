const express =require('express');
const dotenv =require('dotenv')


dotenv.config();
require("./config/database.js");

const app = express();

app.use(express.json());
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
module.exports = app;







