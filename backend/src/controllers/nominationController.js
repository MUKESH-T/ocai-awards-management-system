
import Nomination from "../models/Nomination.js";
import Award from "../models/Award.js";
import generateNominationId from "../utils/generateNominationId.js";

// CREATE NOMINATION
export const createNomination = async (req, res) => {
  try {
    const {
      awardId,
      nominationType,
      nomineeName,
      ageGroup,
      mobile,
      email,
      socialProfileUrl,
      biography,
      guardian
    } = req.body;

    const userId = req.user._id;

    // 1. Validate required fields
    if (
      !awardId ||
      !nominationType ||
      !ageGroup ||
      !mobile ||
      !biography
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required nomination details."
      });
    }

    if (!["Self", "Someone"].includes(nominationType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid nomination type."
      });
    }

    if (!["8-17", "18+"].includes(ageGroup)) {
      return res.status(400).json({
        success: false,
        message: "Invalid age group."
      });
    }

    // 2. Validate nominee information
    const finalNomineeName =
      nominationType === "Self"
        ? req.user.name
        : nomineeName?.trim();

    const finalEmail =
      nominationType === "Self"
        ? req.user.email
        : email?.trim().toLowerCase();

    if (!finalNomineeName || !finalEmail) {
      return res.status(400).json({
        success: false,
        message: "Nominee name and email are required."
      });
    }

    // 3. Check whether award exists and is active
    const award = await Award.findOne({
      _id: awardId,
      isActive: true
    });

    if (!award) {
      return res.status(404).json({
        success: false,
        message: "Award not found or currently inactive."
      });
    }

    // 4. Guardian details required for ages 8–17
    if (ageGroup === "8-17") {
      if (
        !guardian?.name?.trim() ||
        !guardian?.mobile?.trim() ||
        !guardian?.email?.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Parent or legal guardian details are required for ages 8–17."
        });
      }
    }

    // 5. Prevent duplicate nomination for the same award
    const existingNomination = await Nomination.findOne({
      userId,
      awardId
    });

    if (existingNomination) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted a nomination for this award."
      });
    }

    // 6. Allow a maximum of two distinct award categories per user
    const existingAwardIds = await Nomination.distinct("awardId", {
      userId
    });

    if (existingAwardIds.length >= 2) {
      return res.status(400).json({
        success: false,
        message: "You can nominate for a maximum of two award categories."
      });
    }

    // 7. Generate unique nomination ID
    const nominationId = await generateNominationId();

    // 8. Prepare nomination data
    const nominationData = {
      nominationId,
      userId,
      awardId,
      nominationType,
      nomineeName: finalNomineeName,
      ageGroup,
      mobile: mobile.trim(),
      email: finalEmail,
      socialProfileUrl: socialProfileUrl?.trim() || "",
      biography: biography.trim(),
      status: "Pending"
    };

    // Include guardian only for ages 8–17
    if (ageGroup === "8-17") {
      nominationData.guardian = {
        name: guardian.name.trim(),
        mobile: guardian.mobile.trim(),
        email: guardian.email.trim().toLowerCase()
      };
    }

    // 9. Save nomination
    const nomination = await Nomination.create(nominationData);

    res.status(201).json({
      success: true,
      message: "Nomination submitted successfully.",
      data: nomination
    });

  } catch (error) {
    // Handle duplicate database index errors
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A nomination for this award has already been submitted."
      });
    }

    console.error("Create nomination error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to submit nomination."
    });
  }
};

// GET LOGGED-IN USER'S NOMINATIONS
export const getMyNominations = async (req, res) => {
  try {
    const nominations = await Nomination.find({
      userId: req.user._id
    })
      .populate("awardId", "title description")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: nominations.length,
      data: nominations
    });

  } catch (error) {
    console.error("Get my nominations error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch nominations."
    });
  }
};
