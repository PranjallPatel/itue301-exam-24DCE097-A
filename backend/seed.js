
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("./config/db");
const Hub = require("./models/Hub");

const seedHubs = async () => {
  try {
    await connectDB();

    // Remove existing hub records before inserting sample data
    await Hub.deleteMany({});

    const hubs = [
      {
        name: "Ahmedabad Main Hub",
        city: "Ahmedabad",
        pincode: "380001",
        isOperational: true
      },
      {
        name: "Vadodara Central Hub",
        city: "Vadodara",
        pincode: "390001",
        isOperational: true
      },
      {
        name: "Surat Regional Hub",
        city: "Surat",
        pincode: "395001",
        isOperational: false
      }
    ];

    await Hub.insertMany(hubs);

    console.log("Three hubs inserted successfully");
    console.log("One hub is inactive for testing");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.log("Seed Error:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedHubs();
