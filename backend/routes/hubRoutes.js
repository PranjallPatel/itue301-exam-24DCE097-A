
const express = require("express");
const router = express.Router();

const { getHubs, updateHub } = require("../controllers/hubController");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

// Public route - get all hubs
router.get("/", getHubs);

// Only agents can update hubs
router.patch("/:id", authGuard, authorize("agent", "admin"), updateHub);

module.exports = router;
