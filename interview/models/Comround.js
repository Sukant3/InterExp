const mongoose=require('mongoose')

const ComroundSchema=new mongoose.Schema({
   rounds: [{
    roundName: {
      type: String,
      enum: ['Online Assessment', 'Aptitude Test', 'Group Discussion', 
             'Technical Round 1', 'Technical Round 2', 'Technical Round 3', 
             'HR Round', 'Managerial Round', 'Final Round'],
      required: true
    },
    roundOrder: { type: Number, required: true },
    durationMinutes: Number,
    interviewerCount: { type: Number, default: 1 },
    difficultyLevel: {
      type: Number,
      min: 1,
      max: 10
    },
    questions: {
      technicalQuestions: String,
      codingProblems: String,
      hrBehavioralQuestions: String,
      otherQuestions: String
    },
    tips: {
      whatWentWell: String,
      areasForImprovement: String,
      adviceForCandidates: String,
      preparationResources: String
    }
  }],
   preInterviewDetails: {
    companyPresentationQuality: {
      type: String,
      enum: ['Excellent', 'Good', 'Average', 'Poor']
    },
    roleInformationClarity: {
      type: String,
      enum: ['Very Clear', 'Somewhat Clear', 'Unclear']
    },
    eligibilityCriteriaMet: {
      type: String,
      enum: ['Yes', 'No', 'Partially']
    }
  },
   interviewEnvironment: {
    interviewMode: {
      type: String,
      enum: ['In-person', 'Video Call', 'Phone', 'Hybrid']
    },
    interviewerBehavior: {
      type: String,
      enum: ['Very Friendly', 'Professional', 'Neutral', 'Intimidating']
    },
    stressLevel: {
      type: Number,
      min: 1,
      max: 10
    },
    breakTimeBetweenRounds: {
      type: String,
      enum: ['No breaks', '15 min', '30 min', '1 hour', 'More than 1 hour']
    },
    unexpectedSituations: String,
    joiningOfferProcess: String
  },


   preparationResources: {
    booksWebsites: [String], // Array of resources
    mockInterviewsTaken: { type: Boolean, default: false },
    peerStudyGroup: { type: Boolean, default: false },
    keyPreparationTips: String,
    commonMistakesToAvoid: String,
    salaryDiscussion: {
      type: String,
      enum: ['Yes', 'No', 'Not Applicable']
    },
    joiningDateNegotiation: {
      type: String,
      enum: ['Yes', 'No', 'Not Applicable']
    }
  },
   
   // Detailed Experience
  detailedExperienceText: String,
  
  // Community Features
  isAnonymous: { type: Boolean, default: false },
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
  viewCount: { type: Number, default: 0 },
  tags: [String],
  
  // Comments (Embedded Array)
  comments: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    commentText: { type: String, required: true },
    parentCommentId: mongoose.Schema.Types.ObjectId,
    upvotes: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
  }]
  
}, { timestamps: true });


module.exports=mongoose.model('Comround',ComroundSchema)