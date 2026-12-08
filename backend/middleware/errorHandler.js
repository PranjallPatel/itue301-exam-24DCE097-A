
const errorHandler = (err, req, res, next) => {

    console.log("Error:", err.message);

    if (err.name === "ValidationError") {

        const messages = Object.values(err.errors).map(
            item => item.message
        );

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: messages
        });

    }

    if (err.code === 11000) {

        return res.status(409).json({
            success: false,
            message: "Duplicate value already exists"
        });

    }

    if (err.name === "CastError") {

        return res.status(400).json({
            success: false,
            message: "Invalid ID format"
        });

    }

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });

};

module.exports = errorHandler;
