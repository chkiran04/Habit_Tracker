import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    name: { type: String, required: true },

    // new →  category with icon support
    category: {
      type: String,
      enum: ["Exercise", "Diet", "Sleep", "Meditation", "Study", "General"],
      default: "General"
    },

    frequency: { type: String, default: "Daily" },
    notes: String,

    // logs used for heatmap & streak
    logs: [
      {
        date: String, // YYYY-MM-DD
        status: {
          type: String,
          enum: ["completed", "skipped"],
          default: "completed"
        },
      },
    ],

    // achievement tracking
    badges: {
      type: [String],
      default: []
    }

  },
  { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);
