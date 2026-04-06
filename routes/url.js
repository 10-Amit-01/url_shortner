const express = require("express");
const urlController = require('../controllers/urlContoller');
const router = express.Router();
const rateLimiter = require('../middlewares/rateLimiter');


// /shorten
router.post("/shorten", rateLimiter, urlController.createShortUrl);

// /:shortCode
router.get("/:shortCode", rateLimiter, urlController.redirectToLongUrl);

module.exports = router;