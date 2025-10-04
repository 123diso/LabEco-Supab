const express = require("express");
const ctrl = require("../controllers/posts.controller");
const router = express.Router();

router.get("/search-tutorial", ctrl.searchTutorial);

module.exports = router;
