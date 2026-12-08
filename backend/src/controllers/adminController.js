
import User from "../models/User.js";
import Nomination from "../models/Nomination.js";
import Award from "../models/Award.js";

// ADMIN DASHBOARD STATISTICS
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalNominations,
      pendingNominations,
      acceptedNominations,
      rejectedNominations,
      totalAwards,
      activeAwards
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Nomination.countDocuments(),
      Nomination.countDocuments({ status: "Pending" }),
      Nomination.countDocuments({ status: "Accepted" }),
      Nomination.countDocuments({ status: "Rejected" }),
      Award.countDocuments(),
      Award.countDocuments({ isActive: true })
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalNominations,
        pendingNominations,
        acceptedNominations,
        rejectedNominations,
        totalAwards,
        activeAwards
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch dashboard statistics."
    });
  }
};


// GET ALL NOMINATIONS WITH SEARCH AND FILTER
export const getAllNominations = async (req, res) => {
  try {
    const {
      search,
      status,
      awardId,
      page = 1,
      limit = 10
    } = req.query;

    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const perPage = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

    const filter = {};

    if (status) {
      if (!["Pending", "Accepted", "Rejected"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid nomination status."
        });
      }

      filter.status = status;
    }

    if (awardId) {
      if (!/^[a-f\d]{24}$/i.test(awardId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid award ID."
        });
      }

      filter.awardId = awardId;
    }

    if (search) {
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { nominationId: { $regex: safeSearch, $options: "i" } },
        { nomineeName: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
        { mobile: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const [nominations, total] = await Promise.all([
      Nomination.find(filter)
        .populate("userId", "name email")
        .populate("awardId", "title")
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * perPage)
        .limit(perPage),

      Nomination.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: nominations.length,
      pagination: {
        total,
        page: currentPage,
        limit: perPage,
        totalPages: Math.ceil(total / perPage)
      },
      data: nominations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch nominations."
    });
  }
};


// ACCEPT OR REJECT NOMINATION
export const updateNominationStatus = async (req, res) => {
  try {
    const { status, adminRemarks = "" } = req.body;

    if (!["Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Accepted or Rejected."
      });
    }

    const nomination = await Nomination.findById(req.params.id);

    if (!nomination) {
      return res.status(404).json({
        success: false,
        message: "Nomination not found."
      });
    }

    nomination.status = status;
    nomination.adminRemarks = adminRemarks.trim();

    await nomination.save();

    res.status(200).json({
      success: true,
      message: `Nomination ${status.toLowerCase()} successfully.`,
      data: nomination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update nomination status."
    });
  }
};


// GET ALL REGISTERED USERS
export const getAllUsers = async (req, res) => {
  try {
    const {
      search,
      page = 1,
      limit = 10
    } = req.query;

    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const perPage = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

    const filter = { role: "user" };

    if (search) {
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const [users, total] = await Promise.all([
      User.find(filter)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * perPage)
        .limit(perPage)
        .lean(),

      User.countDocuments(filter)
    ]);

    const usersWithNominations = await Promise.all(
      users.map(async (user) => {
        const nominations = await Nomination.find({
          userId: user._id
        })
          .populate("awardId", "title")
          .select("nominationId nomineeName status createdAt awardId")
          .sort({ createdAt: -1 })
          .lean();

        return {
          ...user,
          nominations
        };
      })
    );

    res.status(200).json({
      success: true,
      count: users.length,
      pagination: {
        total,
        page: currentPage,
        limit: perPage,
        totalPages: Math.ceil(total / perPage)
      },
      data: usersWithNominations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch users."
    });
  }
};
