const jwt = require('jsonwebtoken');

const SECRET_KEY = 'hict32022-super-secret';



function verifyToken(req,res,next){


    const token = req.headers.authorization;


    if(!token){

        return res.status(401).json({
            message:"Token required"
        });

    }



    try{

        const decoded =
        jwt.verify(
            token.replace("Bearer ",""),
            SECRET_KEY
        );


        req.user = decoded;


        next();


    }
    catch(error){

        res.status(403).json({
            message:"Invalid token"
        });

    }


}


module.exports = {
    verifyToken
};