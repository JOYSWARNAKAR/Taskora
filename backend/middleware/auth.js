const { clerkClient, getAuth } = require("@clerk/express");
const User = require("../models/User");

const getOrCreateClerkUser = async (
  clerkUserId,
  fetchClerkUser = (id) => clerkClient.users.getUser(id),
) => {
  const linkedUser = await User.findOne({ clerkId: clerkUserId });
  if (linkedUser) return linkedUser;

  const clerkUser = await fetchClerkUser(clerkUserId);
  const primaryEmail = clerkUser.emailAddresses.find(
    ({ id }) => id === clerkUser.primaryEmailAddressId,
  );

  if (
    !primaryEmail ||
    primaryEmail.verification?.status !== "verified"
  ) {
    const error = new Error("A verified primary email address is required.");
    error.publicStatusCode = 403;
    throw error;
  }

  const email = primaryEmail.emailAddress.trim().toLowerCase();
  const name = (
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ").trim() ||
    email.split("@")[0]
  ).slice(0, 50);
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    if (existingUser.clerkId && existingUser.clerkId !== clerkUserId) {
      const error = new Error("This email is already linked to another account.");
      error.publicStatusCode = 409;
      throw error;
    }
    if (!existingUser.isActive) {
      const error = new Error("This account is deactivated.");
      error.publicStatusCode = 403;
      throw error;
    }

    existingUser.clerkId = clerkUserId;
    existingUser.name = name;
    existingUser.avatar = clerkUser.imageUrl || existingUser.avatar;
    existingUser.lastLogin = new Date();
    return existingUser.save();
  }

  return User.create({
    clerkId: clerkUserId,
    name,
    email,
    avatar: clerkUser.imageUrl || null,
    lastLogin: new Date(),
  });
};

const authenticate = async (req, res, next) => {
  const { isAuthenticated, userId } = getAuth(req);

  if (!isAuthenticated || !userId) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    let user;
    try {
      user = await getOrCreateClerkUser(userId);
    } catch (error) {
      if (error.code !== 11000) throw error;
      user = await User.findOne({ clerkId: userId });
      if (!user) throw error;
    }

    if (!user || !user.isActive) {
      return res.status(403).json({ message: "This account is deactivated." });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Clerk authentication error:", error);
    const statusCode = error.publicStatusCode || 503;
    res.status(statusCode).json({
      message:
        error.publicStatusCode
          ? error.message
          : "Unable to verify your account.",
    });
  }
};

module.exports = { authenticate, getOrCreateClerkUser };
