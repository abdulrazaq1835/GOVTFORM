
import Registration from "../models/Registration.js";

import {
  generateApplicationId,
  generateProfileToken,
  hashToken
} from "../utils/generateToken.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/"
};

// POST - Create Registration
export const createRegistration = async (req, res) => {
  try {
    const {
      fullName,
      fatherName,
      mobile,
      email,
      businessName,
      gstNumber,
      panNumber,
      address,
      locality,
      city,
      district,
      state,
      pinCode,
      businessType,
      registrationPurpose
    } = req.body;

    const existing = await Registration.findOne({
      $or: [
        { mobile },
        { email: email.toLowerCase() }
      ]
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Mobile number or email already registered"
      });
    }

  
    const applicationId = generateApplicationId();
    const profileToken = generateProfileToken();
    const profileTokenHash = hashToken(profileToken);

    const registration = await Registration.create({
      applicationId,
      profileTokenHash,
      fullName,
      fatherName,
      mobile,
      email,
      businessName,
      gstNumber,
      panNumber,
      address,
      locality,
      city,
      district,
      state,
      pinCode,
      businessType,
      registrationPurpose
    });

    // Save private token in HTTP-only cookie
    res.cookie("profileAccess", profileToken, cookieOptions);

    return res.status(201).json({
      success: true,
      message: "Registration submitted successfully",
      data: {
        applicationId: registration.applicationId,
        fullName: registration.fullName,
        status: registration.status
      }
    });

  } catch (error) {
    console.error("Registration Error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate registration details"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};



export const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .select(
        "applicationId fullName city district state businessName businessType status createdAt"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: registrations.length,
      data: registrations
    });

  } catch (error) {
    console.error("Fetch Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch registrations"
    });
  }
};


// GET - My Profile
export const getMyProfile = async (req, res) => {
  try {
    const registration = await Registration.findById(
      req.registration._id
    ).select("-profileTokenHash");

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: registration
    });

  } catch (error) {
    console.error("Profile Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile"
    });
  }
};


// PATCH - Update Own Profile
export const updateRegistration = async (req, res) => {
  try {
    const {
      mobile,
      email,
      address,
      locality,
      city,
      district,
      state,
      pinCode
    } = req.body;

    const updates = {};

    if (mobile !== undefined) updates.mobile = mobile;
    if (email !== undefined) updates.email = email.toLowerCase();
    if (address !== undefined) updates.address = address;
    if (locality !== undefined) updates.locality = locality;
    if (city !== undefined) updates.city = city;
    if (district !== undefined) updates.district = district;
    if (state !== undefined) updates.state = state;
    if (pinCode !== undefined) updates.pinCode = pinCode;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update"
      });
    }

    // Check duplicate mobile or email
    if (updates.mobile || updates.email) {
      const conditions = [];

      if (updates.mobile) {
        conditions.push({ mobile: updates.mobile });
      }

      if (updates.email) {
        conditions.push({ email: updates.email });
      }

      const existing = await Registration.findOne({
        _id: { $ne: req.registration._id },
        $or: conditions
      });

      if (existing) {
        return res.status(409).json({
          success: false,
          message: "Mobile or email already registered"
        });
      }
    }

    const registration = await Registration.findByIdAndUpdate(
      req.registration._id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    ).select("-profileTokenHash");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: registration
    });

  } catch (error) {
    console.error("Update Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile"
    });
  }
};


// DELETE - Delete Own Profile
export const deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(
      req.registration._id
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    res.clearCookie("profileAccess", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully"
    });

  } catch (error) {
    console.error("Delete Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete profile"
    });
  }
};
