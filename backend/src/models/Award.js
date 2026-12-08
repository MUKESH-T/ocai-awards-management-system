
import mongoose from "mongoose";

const awardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Award title is required"],
      unique: true,
      trim: true
    },

    description: {
      type: String,
      required: [true, "Award description is required"],
      trim: true
    },

    eligibilityCriteria: {
      type: String,
      required: [true, "Eligibility criteria is required"],
      trim: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Award = mongoose.model("Award", awardSchema);

export default Award;
