// db.js
const mysql = require('mysql2');

function getConnection() {
  return mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT || 3306,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD,
    database: process.env.MYSQLDATABASE,
  });
}

module.exports = { getConnection };