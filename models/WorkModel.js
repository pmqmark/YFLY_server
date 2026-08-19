const mongoose = require("mongoose");

const WorkSchema = new mongoose.Schema(
  {
    applicationId: { type: mongoose.Types.ObjectId, required: true },
    stepperId: { type: mongoose.Types.ObjectId, required: true },
    studentId: { type: mongoose.Types.ObjectId },
    assignee: { type: mongoose.Types.ObjectId, required: true },
    stepNumber: { type: Number, required: true },
    stepStatus: { type: String },
    timerState: {
      type: String,
      enum: ["stopped", "running", "paused"],
      default: "stopped",
    },
    startedAt: { type: Date },
    pausedAt: { type: Date },
    elapsedSeconds: { type: Number, default: 0 },
    lastTimerUpdateAt: { type: Date },
    completedAt: { type: Date },
  },
  { timestamps: true },
);

const Work = mongoose.model("Work", WorkSchema);

module.exports = Work;
