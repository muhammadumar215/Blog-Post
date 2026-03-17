const jwt = require('jsonwebtoken');
// middleware to protected routes.
function protected(req,res,next){
    const token = req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({message: "No token, authorization denied"});
}
try{
    const decoded = jwt.verify(token, process.env.secretkey);
    req.user = decoded.id; // it gives string id , req.user to know who is making the request
    next();
}
catch(err){
    return res.status(500).json({})
}
}

module.exports={protected}; 

//jwt.verify() checks if the token is valid.
//"secret123" is the secret key used when the token was created.
//If valid, decoded contains the payload from the token (e.g., user ID, email).
//Example payload: { id: "12345", iat: 1698500000 }

//next = function to move to the next middleware