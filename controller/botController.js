const Bot = require("../models/bot");

// Create bot
exports.createBot = async (req, res) => {
  const bot = await Bot.create(req.body);
  res.json(bot);
};

// Enable / Disable bot
exports.toggleBot = async (req, res) => {
  const bot = await Bot.findById(req.params.id);
  bot.enabled = !bot.enabled;
  await bot.save();
  res.json(bot);
};

// Delete bot
exports.deleteBot = async (req, res) => {
  await Bot.findByIdAndDelete(req.params.id);
  res.json({ message: "Bot deleted" });
};
