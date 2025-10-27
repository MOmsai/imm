const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'tinkuu',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// app.js  (right after session import)
const Redis = require('redis');
const RedisStore = require('connect-redis')(session);

const redisClient = Redis.createClient({
  url: process.env.REDIS_URL,   // Railway will give you this
});

app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET || 'tinkuu',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: process.env.NODE_ENV === 'production' },
  })
);

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const hodRoutes = require('./routes/hodRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const studentRoutes = require('./routes/studentRoutes'); 
app.use('/api', studentRoutes);
app.use(express.static(path.join(__dirname, 'images')))
app.get('/image', (req, res) => {
    res.sendFile(path.join(__dirname, 'images', 'img2.png'));
});
app.use('/', authRoutes);
app.use('/api', adminRoutes);
app.use('/api', hodRoutes);
app.use('/api', facultyRoutes);


// app.listen(5660, () => {
//     console.log("Server running on port 5660");
// });

const port = process.env.PORT || 5660;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
module.exports = app;