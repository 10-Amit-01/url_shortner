const Url = require("../models/Url");
const { nanoid } = require('nanoid');
const { redisClient } = require('../config/redis')

exports.createShortUrl = async (req, res) => {
    const { longUrl } = req.body;
    try {
        new URL(longUrl);
    } catch (err) {
        return res.status(400).json({ error: "Invalid URL" });
    }

    const shortCode = nanoid(8);
    const url = new Url({ originalUrl: longUrl, shortCode });
    await redisClient.set(url.shortCode, longUrl, { EX: 900 });
    await url.save();
    res.json({ message: "URL created successfully", url: url.shortCode });
}

exports.redirectToLongUrl = async (req, res) => {
    const { shortCode } = req.params;
    const cachedUrl = await redisClient.get(shortCode)
    if (cachedUrl) {
        return res.redirect(cachedUrl)
    }
    const url = await Url.findOne({ shortCode });
    await redisClient.set(url.shortCode, url.originalUrl, { EX: 900 });
    if (!url) return res.status(404).json({ error: "Short URL not found" });

    url.clicks += 1;
    await url.save();

    const target = /^https?:\/\//i.test(url.originalUrl)
        ? url.originalUrl
        : "https://" + url.originalUrl;

    return res.redirect(target);
}