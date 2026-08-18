const puppeteer = require("puppeteer");
const Video = require("../models/video");

const scrapeYoutube = async (keyword, botId) => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(`https://www.youtube.com/results?search_query=${keyword}`, {
    waitUntil: "networkidle2"
  });

  await page.waitForSelector("ytd-video-renderer");

  const videos = await page.evaluate(() => {
    return Array.from(document.querySelectorAll("ytd-video-renderer")).slice(0, 5).map(video => ({
      title: video.querySelector("#video-title")?.innerText,
      channel: video.querySelector("ytd-channel-name")?.innerText,
      views: video.querySelector("#metadata-line span")?.innerText,
      published: video.querySelectorAll("#metadata-line span")[1]?.innerText,
      videoUrl: "https://youtube.com" + video.querySelector("#video-title")?.getAttribute("href"),
      thumbnail: video.querySelector("img")?.src
    }));
  });

  for (let v of videos) {
    await Video.create({ ...v, botId });
  }

  await browser.close();
};

module.exports = scrapeYoutube;
