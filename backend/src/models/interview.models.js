const mongoose = require('mongoose');

const requiredString = (fieldName) => ({
  type: String,
  required: [true, `${fieldName} is required`]
});

const generalQuestionSchema = new mongoose.Schema({
    question: {
       ...requiredString("question")
    },
    answer: {
       ...requiredString("answer")
    },
    intention: {
        ...requiredString("intention")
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
       ...requiredString("skill")
    },
    severity: {
        ...requiredString("severity"),
        enum: [high, medium, low]
    }
}, { _id: false })

const preparationPlanSchema = new mongoose.Schema({
    day: {
        ...requiredString("day")
    },
    focus: {
        ...requiredString("focus")
    },
    tasks: {
        ...requiredString("tasks")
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
        ...requiredString("resume")
    },
    jobDescription: {
        ...requiredString("job description")
    },
    selfdescription: {
        ...requiredString("self description")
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