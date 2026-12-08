
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-booked", async (data) => {
  console.log(
    `[NOTIFY] start ${new Date().toISOString()} - ${data.trackingId}`
  );

  try {
    // Simulate SMS notification taking 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done ${new Date().toISOString()} - SMS sent to ${data.email}`
    );
  } catch (error) {
    console.log("[NOTIFY] Error:", error.message);
  }
});
