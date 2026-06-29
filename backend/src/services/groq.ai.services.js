const Groq = require("groq-sdk");
const { z } = require("zod");
require('dotenv').config()

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z.number().int().min(0).max(100),
  technicalQuestions: z.array(
    z.object({
      question: z.string(),
      intention: z.string(),
      answer: z.string(),
    }),
  ),
  behavioralQuestions: z.array(
    z.object({
      question: z.string(),
      intention: z.string(),
      answer: z.string(),
    }),
  ),
  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["low", "medium", "high"]),
    }),
  ),
  preparationPlan: z.array(
    z.object({
      day: z.number(),
      focus: z.string(),
      tasks: z.array(z.string()),
    }),
  ),
  title: z.string(),
});

const TRANSIENT_STATUSES = new Set([429, 500, 502, 503, 504]);

function isTransientError(err) {
  const status = err?.status ?? err?.code ?? err?.response?.status;

  if (TRANSIENT_STATUSES.has(Number(status))) {
    return true;
  }

  const msg = String(err?.message || "");

  return /rate.?limit|overloaded|temporar|unavailable/i.test(msg);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MODEL_FALLBACK_CHAIN = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
];

async function callGroqWithRetry(
  messages,
  { maxAttempts = 3, baseDelayMs = 1000, models = MODEL_FALLBACK_CHAIN } = {},
) {
  let lastErr;

  for (const model of models) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await groq.chat.completions.create({
          model,
          messages,
          temperature: 0.3,
          response_format: {
            type: "json_object",
          },
        });
      } catch (err) {
        lastErr = err;

        const transient = isTransientError(err);

        if (!transient) {
          throw err;
        }

        if (attempt === maxAttempts) {
          console.warn(
            `Groq model "${model}" exhausted ${maxAttempts} attempts. Falling back to next model.`,
          );
          break;
        }

        const backoff = baseDelayMs * 2 ** (attempt - 1);
        const jitter = Math.floor(Math.random() * 250);

        console.warn(
          `Groq transient error on "${model}" (attempt ${attempt}/${maxAttempts}): ${err.message}`,
        );

        await sleep(backoff + jitter);
      }
    }
  }

  const overload = new Error(
    "Groq service is overloaded. Please try again later.",
  );

  overload.status = 503;
  overload.cause = lastErr;

  throw overload;
}

async function generateInterviewReportGroq({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `
You are preparing a personalized interview report for ONE specific candidate.
Carefully read the candidate's resume, their self description, and the target job
description, then ground every part of your output in what you actually find.

How to analyze:
1. From the RESUME, extract the candidate's real work experience (roles, years,
   responsibilities), technical skills, tools, projects, and education.
2. From the JOB DESCRIPTION, extract the skills, technologies, and experience the
   role requires.
3. "matchScore" = how well the candidate's actual experience + skills fit the job
   requirements. It MUST be an INTEGER from 0 to 100 (never a decimal, never 0–1).
   Examples: poor match = 25, average = 60, good = 80, excellent = 95.
4. "skillGaps" = skills/technologies the JOB requires but that are MISSING or only
   weakly evidenced in the resume. Set severity by how critical the skill is to the
   role. Do NOT list skills the candidate clearly already has.
5. "technicalQuestions" (5–8) must be tailored to the candidate's real background
   and the job's tech stack — reference their actual experience where relevant, not
   generic textbook questions.
6. "behavioralQuestions" (4–6) should probe the candidate's actual roles, projects,
   and the self description.
7. For each question, "intention" = why an interviewer asks it, and "answer" = how
   THIS candidate should answer using their specific experience.
8. "preparationPlan" = a realistic day-wise plan (5–7 days) focused on closing the
   identified skill gaps.
9. "title" = the job title from the job description.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Return ONLY valid JSON in the following format:

{
  "matchScore": number,
  "technicalQuestions": [
    {
      "question": "",
      "intention": "",
      "answer": ""
    }
  ],
  "behavioralQuestions": [
    {
      "question": "",
      "intention": "",
      "answer": ""
    }
  ],
  "skillGaps": [
    {
      "skill": "",
      "severity": "low|medium|high"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "",
      "tasks": [""]
    }
  ],
  "title": ""
}
`;
// console.log(prompt)

  const response = await callGroqWithRetry([
    {
      role: "system",
      content:
        "You are an expert technical interviewer and career coach. Return only valid JSON.",
    },
    {
      role: "user",
      content: prompt,
    },
  ]);

  const content = response?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("Empty response from Groq");
  }

  try {
    const parsed = JSON.parse(content);

    return interviewReportSchema.parse(parsed);
  } catch (err) {
    console.error("Failed to parse/validate Groq response:", content);

    throw new Error(`Groq returned invalid output: ${err.message}`);
  }
}

module.exports = generateInterviewReportGroq;