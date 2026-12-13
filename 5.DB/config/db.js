// 모듈 불러오기
const mysql = require('mysql2')

const conn = mysql.createConnection({
    // db 연결 처리
    host: process.env.DB_HOST || 'localhost',
    port : Number(process.env.DB_PORT || 3306),
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    user: process.env.DB_USER
})

conn.connect()

console.log('db 연결~')

module.exports = conn
