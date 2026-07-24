const Database = require('better-sqlite3');


// Create / open database file
const db = new Database('users.db');


// Create users table
db.exec(`
CREATE TABLE IF NOT EXISTS users(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    username TEXT UNIQUE NOT NULL,

    password TEXT NOT NULL,

    role TEXT NOT NULL

)
`);



// Add default users only first time

const count = db.prepare(
    'SELECT COUNT(*) AS n FROM users'
).get();



if(count.n === 0){


    const insert = db.prepare(
        'INSERT INTO users(username,password,role) VALUES(?,?,?)'
    );


    insert.run(
        'kamal',
        '1234',
        'admin'
    );


    insert.run(
        'nimali',
        'abcd',
        'student'
    );


    console.log(
        "Database seeded with 2 users."
    );

}



module.exports = db;