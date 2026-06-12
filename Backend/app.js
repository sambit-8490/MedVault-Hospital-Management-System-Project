const express = require('express');
const app = express();
const morgan = require('morgan');
const mongoose = require('mongoose');
mongoose.pluralize(null);
mongoose.set('strictQuery', false);
const cors = require('cors');
require('dotenv').config();

app.use(cors());
app.options('*', cors());

// Middleware
app.use(express.json());
app.use(morgan('tiny'));

// Routes
const feedbackRoutes = require('./routes/feedback');
const hospitalRoutes = require('./routes/hospital');
const appointmentRoutes = require('./routes/appointment');
const usersRoutes = require('./routes/users');
const billingRoutes = require('./routes/billing');
const labtestRoutes = require('./routes/labtest');
const prescriptionRoutes = require('./routes/prescription');

const api = process.env.API_URL || '/api/v1';

app.use('/public', express.static('public'));

// Health check endpoint
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use(`${api}/appointment`, appointmentRoutes);
app.use(`${api}/hospital`, hospitalRoutes);
app.use(`${api}/feedback`, feedbackRoutes);
app.use(`${api}/users`, usersRoutes);
app.use(`${api}/billing`, billingRoutes);
app.use(`${api}/labtest`, labtestRoutes);
app.use(`${api}/prescription`, prescriptionRoutes);

// Database
const connectionString = process.env.CONNECTION_STRING || 'mongodb://127.0.0.1:27017/';
mongoose.connect(connectionString, {
    dbName: 'Hospital_App'
})
.then(() => {
    console.log('Database Connection is ready...');
})
.catch((err) => {
    console.log(err);
});

// Server
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`server is running http://localhost:${port}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});
