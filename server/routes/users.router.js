const express = require("express");
const ctrl = require("../controllers/users.controller");
const router = express.Router();

router.get("/public", ctrl.listPublic);

module.exports = router;
