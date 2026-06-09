const mongoose = require('mongoose');
const { lekha } = require('../reusecode/reuse');

const generalQuestionSchema = new mongoose.Schema({
    question: {
       ...lekha("question")
    },
    answer: {
       ...lekha("answer")
    },
    intention: {
        ...lekha("intention")
    },

}, { _id: false });

const technicalquestionSchema = new mongoose.Schema({
    technicalquestion: [generalQuestionSchema]
})

const behaviouralquestionSchema = new mongoose.Schema({
    behaviouralquestion: [generalQuestionSchema]
})

const skillGapSchema = new mongoose.Schema({
    skill: {
       ...lekha("skill")
    },
    severity: {
        ...lekha("severity"),
        enum: ["high", "medium", "low"]
    }
}, { _id: false })

const preparationPlanSchema = new mongoose.Schema({
    day: {
        ...lekha("day")
    },
    focus: {
        ...lekha("focus")
    },
    tasks: {
        ...lekha("tasks")
    }
}, { _id: false })

const interviewSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    matchingScore: {
        type: Number,
        min: 0,
        max: 100
    },
    resume: {
        ...lekha("resume")
    },
    jobDescription: {
        ...lekha("job description")
    },
    selfdescription: {
        ...lekha("self description")
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    behaviouralquestions: [behaviouralquestionSchema],
    technicalquestions: [technicalquestionSchema],
    skillgaps: [skillGapSchema],
    preparationplan: [preparationPlanSchema]

},{timestamps: true}
)



module.exports = mongoose.model('Interview', interviewSchema);