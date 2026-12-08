
const Hub = require("../models/Hub");
const NodeCache = require("node-cache");

const hubCache = require("../config/cache");

// Get all hubs
const getHubs = async (req, res, next) => {
  try {
    const cachedHubs = hubCache.get("hubs");

    if (cachedHubs) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        hubs: cachedHubs
      });
    }

    const hubs = await Hub.find();

    hubCache.set("hubs", hubs);

    res.set("X-Cache", "MISS");

    res.status(200).json({
      success: true,
      hubs
    });
  } catch (error) {
    next(error);
  }
};

// Update hub
const updateHub = async (req, res, next) => {
  try {
    const updatedHub = await Hub.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedHub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found"
      });
    }

    // Clear old cached hub data
    hubCache.del("hubs");

    res.status(200).json({
      success: true,
      message: "Hub updated successfully",
      hub: updatedHub
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getHubs, updateHub };
