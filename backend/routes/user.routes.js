import {Router} from "express";
import { register } from "../controllers/user.controller.js";
import { login } from "../controllers/user.controller.js";
import multer from "multer";
import { uploadProfilePicture } from "../controllers/user.controller.js";
const router = Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.route("/update_profile_picture")
    .post(upload.single("profile_picture"), uploadProfilePicture);

router.route("/register")
    .post(upload.single("profilePicture"), register);

router.route("/login")
    .post(login);

router.route("/user_update")
    post(updateUserProfile);
    
export default router;
