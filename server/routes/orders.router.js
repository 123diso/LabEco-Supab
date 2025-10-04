const express = require("express");
const ctrl = require("../controllers/orders.controller");
const router = express.Router();

router.get("/", ctrl.listDesc);

module.exports = router;
