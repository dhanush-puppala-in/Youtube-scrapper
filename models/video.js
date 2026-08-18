const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
  title: String,
  channel: String,
  views: String,
  published: String,
  videoUrl: String,
  thumbnail: String,
  botId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bot"
  }
}, { timestamps: true });

module.exports = mongoose.model("Video", videoSchema);
