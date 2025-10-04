const express = require("express");
const ctrl = require("../controllers/products.controller");
const router = express.Router();

router.get("/", ctrl.listAll);
router.get("/lt-50", ctrl.cheaperThan50);
router.get("/electronics-expensive", ctrl.expensiveElectronics);
router.get("/page", ctrl.page);
router.get("/by-user/:userId", ctrl.byUser);

module.exports = router;
