
import mongoose from "mongoose";

const nominationSchema = new mongoose.Schema(
  {
    nominationId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    awardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Award",
      required: true
    },

    nominationType: {
      type: String,
      enum: ["Self", "Someone"],
      required: true
    },

    nomineeName: {
      type: String,
      required: true,
      trim: true
    },

    ageGroup: {
      type: String,
      enum: ["8-17", "18+"],
      required: true
    },

    mobile: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    socialProfileUrl: {
      type: String,
      trim: true,
      default: ""
    },

    biography: {
      type: String,
      required: true,
      trim: true
    },

    guardian: {
      name: {
        type: String,
        trim: true,
        required: function () {
          return this.parent().ageGroup === "8-17";
        }
      },

      mobile: {
        type: String,
        trim: true,
        required: function () {
          return this.parent().ageGroup === "8-17";
        }
      },

      email: {
        type: String,
        lowercase: true,
        trim: true,
        required: function () {
          return this.parent().ageGroup === "8-17";
        }
      }
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending"
    },

    adminRemarks: {
      type: String,
      default: "",
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Prevent the same registered user from nominating twice
// for the same award category.
nominationSchema.index(
  { userId: 1, awardId: 1 },
  { unique: true }
);

const Nomination = mongoose.model("Nomination", nominationSchema);

export default Nomination;
