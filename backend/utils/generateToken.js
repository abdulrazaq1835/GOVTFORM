
import crypto from "crypto";

// Generate Unique Application ID
export const generateApplicationId = () => {
  return "REG" + crypto.randomBytes(6).toString("hex").toUpperCase();
};

// Generate Private Profile Token
export const generateProfileToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// Hash Private Token
export const hashToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};
