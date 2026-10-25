const jwt = require("jsonwebtoken");

const generateToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    const error = new Error("JWT_SECRET is not configured");
    error.code = "JWT_SECRET_MISSING";
    throw error;
  }

  const expiresIn = process.env.JWT_EXPIRE?.trim() || "7d";
  return jwt.sign(payload, secret, { expiresIn });
};


const verifyToken = (token) => {}
const formatErrorResponse = (message, statusCode = 500) => {}
const formatSuccessResponse = (data, message = "Success") => {}
const getPagination = (page, size) => {}
const getPaginationMetadata = (page, limit, totalItems) => {}

module.exports = {
  generateToken,
  verifyToken,
  formatErrorResponse,
  formatSuccessResponse,
  getPagination,
  getPaginationMetadata,
};