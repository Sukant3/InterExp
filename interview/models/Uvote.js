const mongoose=require('mongoose')

const userVoteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  experienceId: { type: mongoose.Schema.Types.ObjectId, ref: 'InterviewExperience', required: true },
  voteType: {
    type: String,
    enum: ['upvote', 'downvote'],
    required: true
  }
}, { timestamps: true });

module.exports=mongoose.model('Uvote',userVoteSchema)