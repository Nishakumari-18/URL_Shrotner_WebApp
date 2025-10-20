import { nanoid } from "nanoid";
import QRCode from "qrcode";
import URL from "../models/urlModel.js";

export const shortenUrl = async (req, res) => {
  const { originalUrl, customAlias } = req.body;
  const base = process.env.BASE_URL;

  try {
    if (customAlias && await URL.findOne({ customAlias })) {
      return res.status(400).json({ message: "Custom alias already taken" });
    }

    const shortCode = customAlias || nanoid(6);
    const shortUrl = `${base}/${shortCode}`;

    const newUrl = await URL.create({ originalUrl, shortCode, customAlias });
    const qrCode = await QRCode.toDataURL(shortUrl);

    res.json({ shortUrl, qrCode });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;
    const url = await URL.findOne({
      $or: [{ shortCode: code }, { customAlias: code }],
    });

    if (!url) return res.status(404).json({ message: "URL not found" });

    url.clicks += 1;
    await url.save();

    return res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAnalytics = async (req, res) => {
  const urls = await URL.find().sort({ createdAt: -1 });
  res.json(urls);
};