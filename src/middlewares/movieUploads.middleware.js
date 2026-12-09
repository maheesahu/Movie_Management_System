import multer from "multer";
import path from 'path';
import { mkdirSync } from "fs";

const uploadPath = path.resolve("uploads");

mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({

    destination : (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename : (req, file, cb) => {
        
        const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

        cb(null, unique + path.extname(file.originalname));
    }

});

const upload = multer({

    storage : storage,

    limits : {
        fileSize : 10 * 1024 * 1024
    },

    fileFilter : (req, file, cb) => {
    
        const allowedType = [
            "image/png",
            "image/jpeg",
            "image/jpg"
        ];

        const allowedExtension = [
            ".jpeg",
            ".jpg",
            ".png"
        ];

        const type = allowedType.includes(file.mimetype);

        const extension = allowedExtension.includes(path.extname(file.originalname).toLowerCase());

        if(type && extension){
            cb(null, true);
        } else {
            return cb(new Error("Only JPG, JPEG and PNG images are allowed"));
        }

    }
});

export default upload;