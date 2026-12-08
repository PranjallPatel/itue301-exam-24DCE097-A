
const validateParcel = (req, res, next) => {

    const {
        destinationCity,
        weightKg,
        serviceType
    } = req.body;

    if (!destinationCity || !destinationCity.trim()) {

        return res.status(400).json({
            success: false,
            message: "Destination city is required"
        });

    }

    if (
        weightKg === undefined ||
        weightKg === null ||
        weightKg === "" ||
        !Number.isFinite(Number(weightKg))
    ) {

        return res.status(400).json({
            success: false,
            message: "Weight must be a number"
        });

    }

    if (Number(weightKg) < 0.1 || Number(weightKg) > 30) {

        return res.status(400).json({
            success: false,
            message: "Weight must be between 0.1 and 30 kg"
        });

    }

    if (!["standard", "express"].includes(serviceType)) {

        return res.status(400).json({
            success: false,
            message: "Invalid service type"
        });

    }

    next();
};

module.exports = validateParcel;
