const mongoose = require("mongoose");

const botSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    keyword: {
      type: String,
      required: true
    },
    enabled: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bot", botSchema);
