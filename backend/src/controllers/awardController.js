
import Award from "../models/Award.js";

// GET ALL ACTIVE AWARDS
export const getAwards = async (req, res) => {
  try {
    const awards = await Award.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: awards.length,
      data: awards
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch awards."
    });
  }
};

// CREATE AWARD (ADMIN)
export const createAward = async (req, res) => {
  try {
    const { title, description, eligibilityCriteria } = req.body;

    if (!title || !description || !eligibilityCriteria) {
      return res.status(400).json({
        success: false,
        message: "Title, description and eligibility criteria are required."
      });
    }

    const existingAward = await Award.findOne({
      title: title.trim()
    });

    if (existingAward) {
      return res.status(409).json({
        success: false,
        message: "Award category already exists."
      });
    }

    const award = await Award.create({
      title,
      description,
      eligibilityCriteria
    });

    res.status(201).json({
      success: true,
      message: "Award created successfully.",
      data: award
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create award."
    });
  }
};

// UPDATE AWARD (ADMIN)
export const updateAward = async (req, res) => {
  try {
    const { title, description, eligibilityCriteria, isActive } = req.body;

    const award = await Award.findById(req.params.id);

    if (!award) {
      return res.status(404).json({
        success: false,
        message: "Award not found."
      });
    }

    if (title !== undefined) award.title = title.trim();
    if (description !== undefined) award.description = description.trim();
    if (eligibilityCriteria !== undefined) {
      award.eligibilityCriteria = eligibilityCriteria.trim();
    }
    if (isActive !== undefined) award.isActive = isActive;

    await award.save();

    res.status(200).json({
      success: true,
      message: "Award updated successfully.",
      data: award
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update award."
    });
  }
};
