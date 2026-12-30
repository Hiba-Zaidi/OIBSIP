
import User from "../model/user.model.js";

export const getCurrentUser = async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(200).json(null);
    }

    const user = await User.findById(req.userId)
      .select("-password")
      .populate("listing")
      .populate("booking");

    if (!user) {
      res.clearCookie("token");
      return res.status(401).json({
        message: "User session is invalid",
      });
    }

    return res.status(200).json(user);

  } catch (error) {
    return res.status(500).json({
      message: `getCurrentUser error: ${error.message}`,
    });
  }
};
