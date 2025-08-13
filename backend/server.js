require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const createError = require('http-errors');

const authRoutes = require('./routes/auth');
const companyRoutes = require('./routes/company');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, message: 'Backend running' }));

app.use('/api/auth', authRoutes);
app.use('/api/company', companyRoutes);

// 404
app.use((req, res, next) => next(createError(404, 'Not Found')));

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));