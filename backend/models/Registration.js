
import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    // Unique Application ID
    applicationId: {
      type: String,
      unique: true,
      required: true
    },

    // Private profile token hash
    profileTokenHash: {
      type: String,
      required: true,
      select: false
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },

    fatherName: {
      type: String,
      required: true,
      trim: true
    },

    mobile: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    businessName: {
      type: String,
      trim: true,
      default: ""
    },

    gstNumber: {
      type: String,
      uppercase: true,
      trim: true,
      default: ""
    },

    panNumber: {
      type: String,
      uppercase: true,
      trim: true,
      default: ""
    },

    address: {
      type: String,
      required: true,
      trim: true
    },

    locality: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    district: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: String,
      required: true,
      trim: true
    },

    pinCode: {
      type: String,
      required: true,
      match: /^[0-9]{6}$/
    },

    businessType: {
      type: String,
      default: ""
    },

    registrationPurpose: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

const Registration = mongoose.model(
  "Registration",
  registrationSchema
);

export default Registration;
