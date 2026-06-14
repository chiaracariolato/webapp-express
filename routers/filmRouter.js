const express = require("express")

const router = express.Router();

const filmController = require("../controllers/filmController");

// ROTTE

//index
router.get("/", filmController.index);

//show
router.get("/:id", filmController.show);

module.exports = router;
