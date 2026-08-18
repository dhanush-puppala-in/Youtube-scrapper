const Bot = require("../models/bot");
const scrapeYoutube = require("../services/youtubeScraper");

exports.startScrape = async (req, res) => {
  const bot = await Bot.findById(req.params.id);
  if (!bot.enabled) {
    return res.status(400).json({ message: "Bot is disabled" });
  }

  await scrapeYoutube(bot.keyword, bot._id);
  res.json({ message: "Scraping completed" });
};
