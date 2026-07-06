const mongoose = require('mongoose');
const { reuse } = require('../reusecode/reuse');

const generalQuestionSchema = new mongoose.Schema({
    question: {
       ...reuse("question")
    },
    answer: {
       ...reuse("answer")
    },
    intention: {
        ...reuse("intention")
    },

}, { _id: false });

const technicalquestionSchema = new mongoose.Schema({
    question: {
       ...reuse("question")
    },
    intention: {
        ...reuse("intention")
    },
    answer: {
        ...reuse("answer")
    }
}, { _id: false })

const behaviouralquestionSchema = new mongoose.Schema({
    question: {
       ...reuse("question")
    },
    intention: {
        ...reuse("intention")
    },
    answer: {
        ...reuse("answer")
    }
}, { _id: false })

const skillGapSchema = new mongoose.Schema({
    skill: {
       ...reuse("skill")
    },
    severity: {
        ...reuse("severity"),
        enum: ["high", "medium", "low"]
    }
}, { _id: false })

const preparationPlanSchema = new mongoose.Schema({
    day: {
        ...reuse("day")
    },
    focus: {
        ...reuse("focus")
    },
    tasks: {
        type:[String],
        required:[true,"tasks is required"]
    }
}, { _id: false })

const interviewSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    matchSummary: {
        type: String,
    },
    resume: {
        ...reuse("resume")
    },
    jobDescription: {
        ...reuse("job description")
    },
    selfDescription: {
        ...reuse("self description")
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    behavioralQuestions: [behaviouralquestionSchema],
    technicalQuestions: [technicalquestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema]

},{timestamps: true}
)



module.exports = mongoose.model('Interview', interviewSchema);