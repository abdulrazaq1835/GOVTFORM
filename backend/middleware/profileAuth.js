
import Registration from "../models/Registration.js";
import { hashToken } from "../utils/generateToken.js";

const profileAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.profileAccess;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Profile access token required"
      });
    }

    const tokenHash = hashToken(token);

    const registration = await Registration.findOne({
      profileTokenHash: tokenHash
    });

    if (!registration) {
      return res.status(401).json({
        success: false,
        message: "Invalid profile access"
      });
    }

    req.registration = registration;

    next();

  } catch (error) {
    console.error("Profile Auth Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Authentication failed"
    });
  }
};

export default profileAuth;
