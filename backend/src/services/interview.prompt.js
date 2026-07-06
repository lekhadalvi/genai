// Single source of truth for the interview-report prompt so every AI provider
// (Groq, Gemini, ...) produces the same properly-grounded analysis of the
// candidate's resume, self description, and the target job description.

const ANALYSIS_INSTRUCTIONS = `You are preparing a personalized interview report for ONE specific candidate.
Carefully read the candidate's resume, their self description, and the target job
description, then ground EVERY part of your output in what you actually find.
Do not invent experience the candidate does not have, and do not give generic
textbook output.

Read ALL of the resume, the self description, and the job description in full
before you score or write anything - do not skim or stop early.

How to analyze:
1. From the RESUME, extract the candidate's real work experience (roles, years,
   responsibilities), technical skills, tools, projects, and education.
2. From the SELF DESCRIPTION, note their goals, self-reported strengths, and any
   weaknesses they admit (e.g. "no AWS experience yet").
3. From the JOB DESCRIPTION, extract the skills, technologies, and experience the
   role requires, and note which are must-haves vs. nice-to-haves.
4. "matchScore" = an HONEST integer from 0 to 100 for how well the candidate's
   ACTUAL experience and skills fit THIS job. Derive it, do not guess:
   a. List the concrete skills, technologies, and experience level the JOB requires.
   b. For each requirement, check whether the RESUME or SELF DESCRIPTION gives real
      evidence the candidate has it (named tech, projects, years) - not just a
      keyword match.
   c. Base the score mainly on the share of the REQUIRED (must-have) skills that are
      clearly evidenced, then adjust for seniority/experience fit and nice-to-haves.
   Calibration bands (do NOT inflate):
   - 90-100: meets essentially all required skills and the right experience level.
   - 75-89:  meets most required skills, only minor gaps.
   - 60-74:  meets about half; several important gaps.
   - 40-59:  meets a few requirements; major gaps.
   - 0-39:   little to no overlap with the requirements.
   It MUST be an INTEGER from 0 to 100 (never a decimal, never a 0-1 fraction).
5. "matchSummary" = 1-2 sentences justifying the score: name the key required skills
   the candidate DOES have and the most important ones they are MISSING. Reference
   the candidate's real background, not generic phrasing.
6. "skillGaps" = skills/technologies the JOB requires but that are MISSING or only
   weakly evidenced in the resume/self description. Set severity by how critical the
   skill is to the role. Do NOT list skills the candidate clearly already has.
7. "technicalQuestions" (5-8) must be tailored to the candidate's real background
   and the job's tech stack - reference their actual experience and projects where
   relevant, not generic questions.
8. "behavioralQuestions" (4-6) should probe the candidate's actual roles, projects,
   and the goals stated in the self description.
9. For each question, "intention" = why an interviewer asks it, and "answer" = how
   THIS candidate should answer using their specific experience.
10. "preparationPlan" = a realistic day-wise plan (5-7 days) focused on closing the
   identified skill gaps.
11. "title" = the job title taken from the job description.`;

const JSON_SHAPE = `Return ONLY valid JSON in the following format:

{
  "matchScore": number,
  "matchSummary": "",
  "technicalQuestions": [
    { "question": "", "intention": "", "answer": "" }
  ],
  "behavioralQuestions": [
    { "question": "", "intention": "", "answer": "" }
  ],
  "skillGaps": [
    { "skill": "", "severity": "low|medium|high" }
  ],
  "preparationPlan": [
    { "day": 1, "focus": "", "tasks": [""] }
  ],
  "title": ""
}`;

/**
 * Build the interview-report prompt.
 * @param {{resume:string, selfDescription:string, jobDescription:string}} input
 * @param {{includeJsonShape?:boolean}} [opts] - include the explicit JSON shape
 *   (needed for providers like Groq that don't enforce a response schema).
 */
const buildInterviewPrompt = (
  { resume, selfDescription, jobDescription },
  { includeJsonShape = false } = {},
) => `${ANALYSIS_INSTRUCTIONS}

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}
${includeJsonShape ? `\n${JSON_SHAPE}\n` : ""}`;

module.exports = { buildInterviewPrompt };
