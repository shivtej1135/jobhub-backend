const express = require('express');
const router=express.Router();
const {registerUser,loginUser }=require("../controllers/authController");
const verifyToken = require('../middleware/authMiddleware');
const {registerValidator,loginValidator}=require('../validators/authValidators');
const validationMiddleware=require('../middleware/validationMiddleware')


router.post("/register",registerValidator,validationMiddleware, registerUser);
router.post("/login", loginValidator,validationMiddleware,loginUser);

router.get('/profile', verifyToken, (req, res) => {
    res.json({ user: req.user });
});

module.exports = router;
