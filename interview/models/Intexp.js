const mongoose = require("mongoose");

const RoundSchema = new mongoose.Schema({
  roundName: { type: String, default: null },
  roundOrder: { type: Number, default: null },
  durationMinutes: { type: Number, default: null },
  interviewerCount: { type: Number, default: null },
  difficultyLevel: { type: Number, min: 1, max: 10, default: null },
  questions: {
    technicalQuestions: { type: String, default: null },
    codingProblems: { type: String, default: null },
    hrBehavioralQuestions: { type: String, default: null },
    otherQuestions: { type: String, default: null },
  },
  tips: {
    whatWentWell: { type: String, default: null },
    areasForImprovement: { type: String, default: null },
    adviceForCandidates: { type: String, default: null },
    preparationResources: { type: String, default: null },
  },
});

const IntexpSchema = new mongoose.Schema(
  {
    userId: { type: String, ref: "User", default: null },
    companyName: { type: String, default: null },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", default: null },
    jobRole: { type: String, default: null },
    interviewDate: { type: Date, default: null },

    interviewLocation: {
      type: String,
      enum: ["On-campus", "Off-campus", "Virtual", null],
      default: null,
    },
    resultStatus: {
      type: String,
      enum: ["Selected", "Rejected", "Waiting", "On Hold", null],
      default: null,
    },
    overallExperienceRating: { type: Number, min: 1, max: 5, default: null },
    wouldRecommend: { type: String, enum: ["Yes", "No", "Maybe", null], default: null },
    preparationTimeWeeks: { type: Number, default: null },
    totalInterviewDurationMinutes: { type: Number, default: null },
    processDifficultyLevel: { type: Number, min: 1, max: 10, default: null },

    // Rounds (Array of Subdocuments)
    rounds: { type: [RoundSchema], default: [] },

    // Pre-interview details
    preInterviewDetails: {
      companyPresentationQuality: { type: String, default: null },
      roleInformationClarity: { type: String, default: null },
      eligibilityCriteriaMet: { type: String, default: null },
    },

    // Interview environment
    interviewEnvironment: {
      interviewMode: { type: String, enum: ["Online", "Offline", "Hybrid","In-person", null], default: null },
      interviewerBehavior: { type: String, default: null },
      stressLevel: { type: String, default: null },
      breakTimeBetweenRounds: { type: String, default: null },
      unexpectedSituations: { type: String, default: null },
      joiningOfferProcess: { type: String, default: null },
    },

    // Preparation resources
    preparationResources: {
      booksWebsites: { type: [String], default: [] },
      mockInterviewsTaken: { type: Boolean, default: false },
      peerStudyGroup: { type: Boolean, default: false },
      keyPreparationTips: { type: String, default: null },
      commonMistakesToAvoid: { type: String, default: null },
      salaryDiscussion: { type: String, default: null },
      joiningDateNegotiation: { type: String, default: null },
    },

    detailedExperienceText: { type: String, default: null },

    // Meta
    isAnonymous: { type: Boolean, default: false },
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    comments: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Intexp", IntexpSchema);
