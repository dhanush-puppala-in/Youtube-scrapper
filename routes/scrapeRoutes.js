const express = require("express");
const router = express.Router();
const { startScrape } = require("../controller/scrapeController");

router.post("/bot/:id/scrape", startScrape);

module.exports = router;
