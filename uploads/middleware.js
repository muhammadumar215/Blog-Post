const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination(req,file,cb){
        cb(null, 'uploads/'); //The slash / means: “This is a folder named uploads, not a file.”
    },
    filename(req,file,cb){
        cb(null, `${Date.now()}-${file.originalname}`);
    }
})




function fileFilter(req,file,cb){
    const allowedTypes = /jpg|jpeg|png/; //this is regular expression
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype =  allowedTypes.test(file.mimetype);

    if(extname && mimetype) cb(null, true);
    else
        cb(new Error('Images only accepted (jpg ,jpeg and png)'));
}

const upload = multer({storage,fileFilter});
module.exports = upload;


/*this defines a function named fileFilter. It runs for each file a user tries to upload. Parameters:
req → the request (everything the user sent)
file → info about the file (like its name, type, size)
cb → a callback function — multer calls this to decide:
✅ accept file
❌ reject file 


 /.../ → this is a regular expression (called regex).
It checks if text contains jpg, jpeg, or png. => [/jpg|jpeg|png/.test("cat.jpg")]     // true

MIME type (pronounced “mime”) means the kind of file — how the browser or server knows what it is.

It’s a short label like:

"image/png" → a PNG image

"image/jpeg" → a JPG image

"text/html" → an HTML file

"application/pdf" → a PDF file

💡 //Simple example:
When you upload or download a file, the MIME type tells the computer,

“Hey, this is an image, not a text file.” */