const express = require('express');

const app = express();

const PORT = 3000;


app.use(express.json());


// Serve HTML files
app.use(express.static('public'));



const db = require('./data/database');


const jwt = require('jsonwebtoken');


const SECRET_KEY =
'hict32022-super-secret';



const {
    verifyToken
}=require('./middleware/auth');





// Books API

let books=[

{
id:1,
title:"Harry Potter"
},

{
id:2,
title:"Lord of the Rings"
}

];



app.get('/api/books',(req,res)=>{

    res.json(books);

});





// LOGIN

app.post('/login',(req,res)=>{


const {
username,
password
}=req.body;



const foundUser = db.prepare(

'SELECT * FROM users WHERE username=?'

).get(username);



if(!foundUser ||
foundUser.password !== password){


return res.status(401).json({

message:"Invalid username or password"

});


}



const token = jwt.sign(

{

id:foundUser.id,

username:foundUser.username,

role:foundUser.role

},

SECRET_KEY,

{
expiresIn:'1h'
}

);



res.json({

message:"Login successful",

token:token

});


});








// REGISTER


app.post('/register',(req,res)=>{


const {
username,
password
}=req.body;



try{


const result=db.prepare(

'INSERT INTO users(username,password,role) VALUES(?,?,?)'

).run(

username,

password,

'student'

);



res.status(201).json({

message:"User created",

id:result.lastInsertRowid

});


}

catch(error){


res.status(409).json({

message:"Username already exists"

});


}


});








// DASHBOARD PROTECTED


app.get('/dashboard',
verifyToken,
(req,res)=>{


res.json({

message:
`Welcome ${req.user.username}`,

user:req.user

});


});







app.listen(PORT,()=>{


console.log(

`Server running on http://localhost:${PORT}`

);


});