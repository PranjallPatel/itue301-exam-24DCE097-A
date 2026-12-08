
const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");
const parcelEvents = require("../events/parcelEvents");

// Book a new parcel
const bookParcel = async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    // Check if hub exists and is operational
    const hub = await Hub.findById(originHubId);

    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: "Hub not found or not operational"
      });
    }

    // Calculate charge on server
    let charge = 50 + (20 * Number(weightKg));

    if (serviceType === "express") {
      charge = charge * 1.5;
    }

    charge = Math.round(charge);

    // Generate unique tracking ID
    const trackingId =
      "SP" + Date.now() + Math.floor(Math.random() * 1000);

    // Create parcel
    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg: Number(weightKg),
      serviceType: serviceType || "standard",
      charge,
      status: "booked"
    });

    // Get customer email for notification
    const customer = await Customer.findById(req.user.id);

    // Send event without waiting for notification
    parcelEvents.emit("parcel-booked", {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      email: customer.email
    });

    res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};

// Get logged-in customer's parcels
const getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id
    })
      .populate("originHubId", "name city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      parcels
    });
  } catch (error) {
    next(error);
  }
};

// Cancel parcel
const cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    // Check parcel owner
    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel another customer's parcel"
      });
    }

    // Only booked parcels can be cancelled
    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Only booked parcels can be cancelled"
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};

// Track parcel using tracking ID
const trackParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findOne({
      trackingId: req.params.trackingId,
      customerId: req.user.id
    }).populate("originHubId", "name city");

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Parcel found successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};


// Update parcel delivery status (Agent)
const updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    const statusFlow = {
      "booked": "in-transit",
      "in-transit": "out-for-delivery",
      "out-for-delivery": "delivered"
    };

    if (statusFlow[parcel.status] !== status) {
      return res.status(400).json({
        success: false,
        message: "Invalid status transition"
      });
    }

    parcel.status = status;
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel status updated successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
  trackParcel
};