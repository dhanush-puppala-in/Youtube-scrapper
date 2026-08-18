const cron = require("node-cron");
const Bot = require("../models/bot");
const scrapeGoogleNews = require("../services/googleScraper");

cron.schedule("0 * * * *", async () => {
  try {
    const bot = await Bot.findOne({ enabled: true });

    if (!bot) {
      console.log("No enabled bot found. Skipping scrape.");
      return;
    }

    console.log("Auto scrape started...");
    await scrapeGoogleNews();
  } catch (error) {
    console.error("Cron error:", error.message);
  }
});
