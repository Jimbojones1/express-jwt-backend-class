const express = require("express");
const router = express.Router();
const usersCtrl = require("../../controllers/auth");
/*---------- Public Routes ----------*/

// 'photo' comes from keyName in the Signupage
// on the formData, formData.append('photo', photo)
router.post("/signup", usersCtrl.signup);
router.post("/login", usersCtrl.login);

module.exports = router;
