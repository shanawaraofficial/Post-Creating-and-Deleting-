const express = require("express");
const router = express.Router();

const controller = require("../controllers/authController");

router.post("/signup", controller.signup);
router.post("/verify", controller.verifyOtp);
router.post("/login", controller.login);

router.get("/dashboard", controller.dashboard);

module.exports = router;