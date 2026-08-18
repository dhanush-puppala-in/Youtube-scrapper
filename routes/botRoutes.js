const express = require("express");
const router = express.Router();
const botCtrl = require("../controller/botController");
const scrapeCtrl = require("../controller/scrapeController");

router.post("/bot", botCtrl.createBot);
router.put("/bot/:id/toggle", botCtrl.toggleBot);
router.delete("/bot/:id", botCtrl.deleteBot);
router.post("/bot/:id/scrape", scrapeCtrl.startScrape);

module.exports = router;
