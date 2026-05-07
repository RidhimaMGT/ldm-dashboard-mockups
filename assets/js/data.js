/* global window */

window.LDM_DATA = {
  colors: {
    teal: "#346776",
    tealDark: "#285766",
    tealSoft: "#86aab4",
    blue: "#477aaf",
    blueSoft: "#c9e2f4",
    gray: "#d1d1d1",
    grayDark: "#9f9f9f",
    cream: "#ebe8cc",
    purple1: "#6e5676",
    purple2: "#8b748f",
    purple3: "#b2a7b2",
    agree1: "#b9cdd4",
    agree2: "#86aab4"
  },

  dashboard2026: {
    /*
      PLACEHOLDER DATA: The 2026 survey document is an instrument, not a results file.
      All 2026 percentages and counts below are placeholder values for mockup layout only.
      Replace these objects with weighted survey results when available.
    */
    overviewKpis: [
      { value: "64%", n: "1,240", label: "view AI as an opportunity for local governance or K-12 education" },
      { value: "18%", n: "1,240", label: "report using AI daily in their role" },
      { value: "57%", n: "390", label: "school board officials report district AI policy or guidance" },
      { value: "49%", n: "390", label: "school boards review postsecondary outcomes data at least annually" }
    ],
    aiTrendKpis: [
      { value: "18%", n: "1,240", label: "using AI daily" },
      { value: "64%", n: "1,240", label: "viewing AI as an opportunity" },
      { value: "16%", n: "1,240", label: "self-identifying as early adopters" },
      { value: "61%", n: "1,240", label: "citing data privacy or security as a roadblock" }
    ],
    schoolBoardKpis: [
      { value: "42%", n: "390", label: "allow student AI use in at least one grade band" },
      { value: "57%", n: "390", label: "report AI policy communication in schools" },
      { value: "22%", n: "390", label: "report parents mostly opposing student AI use" },
      { value: "79%", n: "390", label: "support embedding CCL in high school" }
    ],
    maturity: {
      title: "Which best describes your local government or district's posture toward AI?",
      subtitle: "Self-perception compared with constructed behavior-based segments",
      series: [
        { label: "Self-perception", color: "#346776" },
        { label: "Actual segment", color: "#9f9f9f" }
      ],
      rows: [
        { label: "Leaders / early adopters", values: [{ value: 16, count: 198 }, { value: 9, count: 112 }] },
        { label: "Experimenters / cautious", values: [{ value: 43, count: 533 }, { value: 33, count: 409 }] },
        { label: "Skeptics / wait-and-see", values: [{ value: 31, count: 384 }, { value: 41, count: 508 }] },
        { label: "Restrictive / risk-averse", values: [{ value: 10, count: 124 }, { value: 17, count: 211 }] }
      ]
    },
    aiUsefulness: {
      title: "We're going to list a few tasks you might have in your role. Please tell us how useful AI has been for each of them.",
      subtitle: "% saying AI has been somewhat or very useful",
      rows: [
        { label: "Preparing for meetings", value: 58, count: 719 },
        { label: "Drafting public communications", value: 55, count: 682 },
        { label: "Identifying funding opportunities", value: 49, count: 608 },
        { label: "Comparing policy or program options", value: 42, count: 521 },
        { label: "Applying for grants", value: 39, count: 484 },
        { label: "Tracking community concerns", value: 34, count: 422 },
        { label: "Business recruitment", value: 26, count: 322 }
      ]
    },
    aiImpact: {
      title: "Please assess whether you believe AI will increase, decrease, or have no effect on each of the following outcomes for your community between now and the year 2050.",
      subtitle: "% saying AI will increase or strongly increase each outcome; local government respondents only",
      rows: [
        { label: "Levels of surveillance", value: 66, count: 562 },
        { label: "Inequality", value: 57, count: 486 },
        { label: "Political polarization", value: 52, count: 443 },
        { label: "People's incomes", value: 41, count: 349 },
        { label: "Bias and discrimination", value: 38, count: 324 },
        { label: "Number of jobs", value: 29, count: 247 }
      ]
    },
    aiActionsLocal: {
      title: "Has your local government taken any of the following actions related to the use of AI?",
      subtitle: "% of local government respondents selecting each action",
      rows: [
        { label: "Established a government-wide policy or strategy for AI usage", value: 44, count: 375 },
        { label: "Implemented government-wide training on the use of AI", value: 31, count: 264 },
        { label: "Appointed a committee, commission, or task force on AI usage", value: 25, count: 213 },
        { label: "Hired or appointed staff to guide AI usage", value: 18, count: 153 },
        { label: "Included a budget line item for AI usage", value: 12, count: 102 },
        { label: "Other", value: 5, count: 43 },
        { label: "None of the above", value: 28, count: 239, color: "#6e5676" }
      ]
    },
    aiActionsSchool: {
      title: "Has your district taken any of the following actions related to the use of AI?",
      subtitle: "% of school board respondents selecting each action",
      rows: [
        { label: "Provided training for teachers", value: 47, count: 183 },
        { label: "Provided educational programming for students", value: 39, count: 152 },
        { label: "Appointed a committee, commission, or task force on AI usage", value: 34, count: 133 },
        { label: "Hired or appointed staff to guide AI usage", value: 21, count: 82 },
        { label: "Included a budget line item for AI usage", value: 17, count: 66 },
        { label: "Other", value: 4, count: 16 },
        { label: "None of the above", value: 24, count: 94, color: "#6e5676" }
      ]
    },
    aiBarriers: {
      title: "Which concerns or roadblocks, if any, are limiting the ability to use AI more fully in your local government or district?",
      subtitle: "% selecting each roadblock",
      rows: [
        { label: "Data privacy or security", value: 61, count: 756 },
        { label: "Lack of clear guidance or policies", value: 55, count: 682 },
        { label: "Lack of training or support", value: 48, count: 595 },
        { label: "Bias or discrimination", value: 39, count: 484 },
        { label: "Community backlash", value: 33, count: 409 }
      ]
    },
    aiSupport: {
      title: "Which types of support would be most helpful in addressing these barriers?",
      subtitle: "% selecting each support type; local government respondents only",
      rows: [
        { label: "Clear responsible-use guidance", value: 64, count: 545 },
        { label: "Practical training or coaching", value: 58, count: 494 },
        { label: "Templates, tools, or playbooks", value: 46, count: 392 },
        { label: "Workflow or systems integration", value: 42, count: 358 },
        { label: "Peer community programs", value: 34, count: 290 }
      ]
    },
    k12Challenges: {
      title: "What are the three most pressing challenges for your schools this school year?",
      subtitle: "Select up to three; all response options shown among school board officials",
      rows: [
        { label: "Recruiting and keeping effective teachers", value: 62, count: 242 },
        { label: "Reducing chronic absenteeism", value: 54, count: 211 },
        { label: "Raising math achievement", value: 48, count: 187 },
        { label: "Raising reading achievement", value: 45, count: 176 },
        { label: "Addressing budget shortages", value: 43, count: 168 },
        { label: "Increasing student engagement in school", value: 41, count: 160 },
        { label: "Improving student behavior", value: 38, count: 148 },
        { label: "Recruiting and keeping effective principals", value: 34, count: 133 },
        { label: "Limiting students' cell phone use in schools", value: 31, count: 121 },
        { label: "Increasing student access to advanced coursework", value: 28, count: 109 },
        { label: "Increasing student access to dual enrollment courses", value: 25, count: 98 },
        { label: "Increasing access to potential career opportunities for students", value: 24, count: 94 },
        { label: "Supporting students' responsible use of AI", value: 22, count: 86 },
        { label: "Addressing declining enrollment", value: 19, count: 74 },
        { label: "Managing impacts of immigration enforcement", value: 11, count: 43 },
        { label: "Other", value: 6, count: 23 }
      ]
    },
    aiPotential: {
      title: "In which areas do you believe AI has the most potential?",
      subtitle: "All response options shown among school board officials",
      rows: [
        { label: "Teacher planning time", value: 59, count: 230 },
        { label: "Tutoring", value: 47, count: 183 },
        { label: "College/career advising", value: 43, count: 168 },
        { label: "Classroom instruction", value: 41, count: 160 },
        { label: "Special education support", value: 36, count: 140 },
        { label: "Multilingual learner support", value: 31, count: 121 },
        { label: "Assessment", value: 29, count: 113 },
        { label: "Central/back-office functions", value: 24, count: 94 },
        { label: "Other", value: 5, count: 20 }
      ]
    },
    studentPolicy: {
      title: "What policy, if any, has your district communicated to K-8 and high school students regarding their use of AI for schoolwork this school year?",
      subtitle: "% of school board respondents; K-8 compared with high school",
      series: [
        { label: "K-8", color: "#346776" },
        { label: "High school", color: "#9f9f9f" }
      ],
      rows: [
        { label: "No specific communication", values: [{ value: 24, count: 94 }, { value: 16, count: 62 }] },
        { label: "Students may use AI", values: [{ value: 8, count: 31 }, { value: 18, count: 70 }] },
        { label: "Only if teachers allow", values: [{ value: 38, count: 148 }, { value: 43, count: 168 }] },
        { label: "Students may not use AI", values: [{ value: 18, count: 70 }, { value: 10, count: 39 }] },
        { label: "Do not know", values: [{ value: 12, count: 47 }, { value: 13, count: 51 }] }
      ]
    },
    parentSentiment: {
      title: "Have parents or community members advocated for or against student use of AI for schoolwork?",
      subtitle: "% of school board respondents",
      center: "AI advocacy",
      segments: [
        { label: "No notable advocacy", value: 44, count: 172, color: "#c9e2f4" },
        { label: "Balanced", value: 21, count: 82, color: "#86aab4" },
        { label: "Mostly against", value: 22, count: 86, color: "#6e5676" },
        { label: "Mostly in favor", value: 13, count: 51, color: "#346776" }
      ]
    },
    postsecondaryData: {
      title: "Beyond high school graduation rates, does your school board review data on postsecondary transitions (e.g., employment, credential attainment, wages)?",
      subtitle: "% of school board respondents",
      center: "Data review",
      segments: [
        { label: "Multiple times a year", value: 18, count: 70, color: "#346776" },
        { label: "Usually once a year", value: 31, count: 121, color: "#86aab4" },
        { label: "Yes, but not every year", value: 22, count: 86, color: "#c9e2f4" },
        { label: "No", value: 21, count: 82, color: "#8b748f" },
        { label: "Do not know", value: 8, count: 31, color: "#d1d1d1" }
      ]
    },
    cclSupport: {
      title: "Generally speaking, do you support or oppose embedding CCL into K-8 education or high school education?",
      subtitle: "% support, neutral, or oppose embedding CCL",
      series: [
        { label: "Support", color: "#346776", dark: true },
        { label: "Neutral", color: "#9f9f9f" },
        { label: "Oppose", color: "#6e5676", dark: true }
      ],
      rows: [
        { label: "K-8 education", values: [{ value: 68, count: 265 }, { value: 15, count: 59 }, { value: 17, count: 66 }] },
        { label: "High school education", values: [{ value: 79, count: 308 }, { value: 12, count: 47 }, { value: 9, count: 35 }] }
      ]
    },
    cteAccess: {
      title: "Which of the following CTE opportunities are available for high school students in your community?",
      subtitle: "% selecting each opportunity",
      rows: [
        { label: "Dual enrollment", value: 70, count: 273 },
        { label: "Stand-alone CTE courses", value: 62, count: 242 },
        { label: "Career exploration courses", value: 57, count: 222 },
        { label: "Internships", value: 40, count: 156 },
        { label: "Apprenticeships", value: 28, count: 109 }
      ]
    },
    cteBarriers: {
      title: "What barriers, if any, exist to providing more CTE opportunities for high school students in your community?",
      subtitle: "% selecting each barrier",
      rows: [
        { label: "Financial resources", value: 61, count: 238 },
        { label: "Student transportation", value: 49, count: 191 },
        { label: "Equipment/facilities", value: 43, count: 168 },
        { label: "Lack of community partners", value: 37, count: 144 },
        { label: "Restrictive curriculum requirements", value: 32, count: 125 }
      ]
    },
    mobilityRating: {
      title: "How would you rate economic mobility in your community overall?",
      subtitle: "% of all 2026 respondents",
      center: "Mobility",
      segments: [
        { label: "Excellent or good", value: 38, count: 471, color: "#346776" },
        { label: "Fair", value: 45, count: 558, color: "#86aab4" },
        { label: "Poor", value: 17, count: 211, color: "#6e5676" }
      ]
    },
    mobilityBarriersLocal: {
      title: "Please tell us how much you agree or disagree with the following statements on barriers your local government may face.",
      subtitle: "% agreeing or strongly agreeing; local government respondents",
      rows: [
        { label: "Lack of financial resources", value: 68, count: 579 },
        { label: "Lack of staff capacity", value: 62, count: 528 },
        { label: "Lack of staff training", value: 47, count: 400 },
        { label: "Lack of trust", value: 42, count: 358 },
        { label: "Lack of information resources", value: 40, count: 341 },
        { label: "Short-term focus over long-term impact", value: 39, count: 332 }
      ]
    },
    mobilityBarriersSchool: {
      title: "Please tell us how much you agree or disagree with the following statements on barriers your school district may face.",
      subtitle: "% agreeing or strongly agreeing; school board respondents",
      rows: [
        { label: "Lack of financial resources", value: 72, count: 281, color: "#8fa2b6" },
        { label: "Lack of staff capacity", value: 59, count: 230, color: "#8fa2b6" },
        { label: "Lack of staff training", value: 52, count: 203, color: "#8fa2b6" },
        { label: "Lack of trust", value: 37, count: 144, color: "#8fa2b6" },
        { label: "Lack of information resources", value: 44, count: 172, color: "#8fa2b6" },
        { label: "Short-term focus over long-term impact", value: 34, count: 133, color: "#8fa2b6" }
      ]
    },
    resourceImprovement: {
      title: "Which of the following types of information resources for doing work related to economic mobility would you most like to see improved?",
      subtitle: "% selecting each type; local government respondents only",
      rows: [
        { label: "Data about my community", value: 52, count: 443 },
        { label: "National benchmark data", value: 47, count: 400 },
        { label: "Peer case studies", value: 43, count: 366 },
        { label: "How-to or best-practice guides", value: 40, count: 341 },
        { label: "Training opportunities", value: 35, count: 298 }
      ]
    }
  },

  dashboard2025: {
    /*
      MIXED SOURCE NOTE:
      Visible 2025 values for awareness/adoption are copied from the provided Tableau screenshot.
      2026 values are PLACEHOLDER DATA for mockup layout only and should be replaced with final results.
      2024 values are included only where they were visible in the reference dashboard.
    */
    awarenessKpi: [
      { value: "66.8%", n: "1,190", label: "were aware of at least one priority public good in 2026" }
    ],
    heardComparison: {
      title: "Which of the following have you heard of?",
      subtitle: "*Not all 2025 responses were included in 2026.",
      series: [
        { label: "2025", color: "#9f9f9f" },
        { label: "2026", color: "#346776" }
      ],
      rows: [
        { label: "What Works Cities resources", values: [{ value: 43, count: 515 }, { value: 48, count: 571 }] },
        { label: "Local Infrastructure Hub", values: [{ value: 40, count: 475 }, null] },
        { label: "Upward Mobility Framework", values: [{ value: 36, count: 429 }, { value: 42, count: 500 }] },
        { label: "Economic Mobility Catalog", values: [{ value: 27, count: 321 }, { value: 32, count: 381 }] },
        { label: "National Equity Atlas", values: [{ value: 27, count: 318 }, null] },
        { label: "Opportunity Atlas", values: [{ value: 25, count: 293 }, { value: 29, count: 345 }] },
        { label: "WorkRise", values: [{ value: 23, count: 273 }, null] },
        { label: "Eviction Lab Dataset", values: [{ value: 19, count: 228 }, null] },
        { label: "None of the above", values: [{ value: 59, count: 508 }, null] }
      ]
    },
    usedComparison: {
      title: "Which of the following describes how often you use each resource?",
      series: [
        { label: "2025", color: "#9f9f9f" },
        { label: "2026", color: "#346776" }
      ],
      rows: [
        { label: "What Works Cities resources", values: [{ value: 23, count: 267 }, { value: 27, count: 321 }] },
        { label: "Upward Mobility Framework", values: [{ value: 19, count: 222 }, { value: 24, count: 286 }] },
        { label: "Economic Mobility Catalog", values: [{ value: 14, count: 165 }, { value: 18, count: 214 }] },
        { label: "National Equity Atlas", values: [{ value: 14, count: 162 }, null] },
        { label: "Opportunity Atlas", values: [{ value: 13, count: 151 }, { value: 17, count: 202 }] },
        { label: "WorkRise", values: [{ value: 11, count: 132 }, null] },
        { label: "Eviction Lab Dataset", values: [{ value: 10, count: 114 }, null] }
      ]
    },
    heardSlope: {
      title: "Which of the following have you heard of?",
      subtitle: "Priority public goods, 2024-2026",
      years: [2024, 2025, 2026],
      lines: [
        { label: "Upward Mobility Framework", color: "#477aaf", points: [{ year: 2024, value: 20, count: 168 }, { year: 2025, value: 36, count: 429 }, { year: 2026, value: 42, count: 500 }] },
        { label: "Economic Mobility Catalog", color: "#86aab4", points: [{ year: 2024, value: 14, count: 118 }, { year: 2025, value: 27, count: 321 }, { year: 2026, value: 32, count: 381 }] },
        { label: "Opportunity Atlas", color: "#9f9f9f", points: [{ year: 2024, value: 11, count: 91 }, { year: 2025, value: 25, count: 293 }, { year: 2026, value: 29, count: 345 }] }
      ]
    },
    usedSlope: {
      title: "Which of the following describes how often you use each resource?",
      subtitle: "Priority public goods, 2024-2026",
      years: [2024, 2025, 2026],
      lines: [
        { label: "Upward Mobility Framework", color: "#477aaf", points: [{ year: 2024, value: 12, count: 101 }, { year: 2025, value: 19, count: 222 }, { year: 2026, value: 24, count: 286 }] },
        { label: "Economic Mobility Catalog", color: "#86aab4", points: [{ year: 2024, value: 9, count: 77 }, { year: 2025, value: 14, count: 165 }, { year: 2026, value: 18, count: 214 }] },
        { label: "Opportunity Atlas", color: "#9f9f9f", points: [{ year: 2024, value: 9, count: 77 }, { year: 2025, value: 13, count: 151 }, { year: 2026, value: 17, count: 202 }] }
      ]
    },
    exploratoryHeatmap: {
      title: "Q6: Which of the following have you heard of before?",
      subtitle: "Approximately, how many people live in the community you serve?",
      columns: [
        "None of the above",
        "Economic Mobility Catalog",
        "Eviction Lab Dataset",
        "Local Infrastructure Hub",
        "Mobility Metrics",
        "National Equity Atlas",
        "Opportunity Atlas",
        "What Works Cities resources",
        "WorkRise",
        "Grand Total"
      ],
      rows: [
        { label: "Less than 25,000", values: [51, 19, 7, 29, 24, 15, 13, 30, 16, 100] },
        { label: "25,000-49,999", values: [39, 25, 16, 39, 33, 23, 24, 40, 17, 100] },
        { label: "50,000-99,999", values: [38, 20, 17, 39, 36, 23, 24, 45, 19, 100] },
        { label: "100,000-249,999", values: [28, 43, 31, 55, 51, 39, 35, 60, 32, 100] },
        { label: "250,000-499,999", values: [18, 51, 53, 61, 68, 57, 56, 75, 51, 100] },
        { label: "500,000-1,000,000", values: [17, 44, 50, 63, 60, 62, 48, 71, 46, 100] },
        { label: "Over 1 million", values: [25, 45, 38, 53, 55, 48, 38, 57, 43, 100] },
        { label: "Grand Total", values: [39, 27, 19, 40, 36, 27, 25, 43, 23, 100], total: true }
      ],
      note: "Rows may not sum to totals because respondents could choose more than one response option for some questions."
    },
    exploratoryDifference: {
      title: "Survey Results Between 2024 and 2026",
      subtitle: "Difference in percentage of respondents across years; blank 2026 cells indicate response options not included in the 2026 survey.",
      question: "Q6: Which of the following have you heard of before?",
      rows: [
        { label: "Economic Mobility Catalog (Results for America)", y2024: "118 (14%)", y2025: "321 (27%)", y2026: "381 (32%)", trend: "up", highlight: true },
        { label: "Eviction Lab Dataset", y2024: "53 (6%)", y2025: "228 (19%)", y2026: "", trend: "na" },
        { label: "Local Infrastructure Hub (Bloomberg NLC)", y2024: "169 (20%)", y2025: "475 (40%)", y2026: "", trend: "na" },
        { label: "Mobility Metrics / Upward Mobility Framework", y2024: "168 (20%)", y2025: "429 (36%)", y2026: "500 (42%)", trend: "up" },
        { label: "National Equity Atlas (PolicyLink)", y2024: "91 (11%)", y2025: "318 (27%)", y2026: "", trend: "na" },
        { label: "Opportunity Atlas (Opportunity Insights)", y2024: "91 (11%)", y2025: "293 (25%)", y2026: "345 (29%)", trend: "up" },
        { label: "What Works Cities resources (Bloomberg)", y2024: "176 (21%)", y2025: "515 (43%)", y2026: "571 (48%)", trend: "up" },
        { label: "WorkRise", y2024: "96 (11%)", y2025: "273 (23%)", y2026: "", trend: "na" },
        { label: "None of the above", y2024: "508 (59%)", y2025: "467 (39%)", y2026: "", trend: "na" }
      ]
    },
    likertSegments: [
      { label: "Strongly disagree", color: "#6e5676", dark: true },
      { label: "Disagree", color: "#8b748f", dark: true },
      { label: "Somewhat disagree", color: "#b2a7b2" },
      { label: "Somewhat agree", color: "#b9cdd4" },
      { label: "Agree", color: "#86aab4" },
      { label: "Strongly agree", color: "#346776", dark: true }
    ],
    barriersLikertComparison: {
      title: "Please tell us how much you agree or disagree with the following statements on barriers your local government may face.",
      subtitle: "2026 data/information wording mapped to the closest repeated concept",
      note: "*2026 survey included new responses.",
      rows: [
        { label: "Lack of financial resources*", years: [{ year: "2026", values: [4, 10, 18, 32, 24, 12] }] },
        { label: "Lack of staff capacity*", years: [{ year: "2026", values: [5, 13, 20, 31, 21, 10] }] },
        { label: "Decisions lack strong data / information resources", years: [{ year: "2025", values: [7, 23, 16, 35, 15, 5] }, { year: "2026", values: [6, 20, 15, 36, 17, 6] }] },
        { label: "Community lacks trust in local government", years: [{ year: "2025", values: [5, 15, 18, 32, 18, 12] }, { year: "2026", values: [4, 14, 17, 33, 19, 13] }] },
        { label: "Initiatives are limited by lack of staff training", years: [{ year: "2025", values: [5, 20, 21, 32, 15, 7] }, { year: "2026", values: [5, 18, 19, 34, 16, 8] }] },
        { label: "Government prioritizes short-term over long-term impact", years: [{ year: "2025", values: [6, 19, 20, 27, 18, 11] }, { year: "2026", values: [5, 18, 19, 29, 18, 11] }] }
      ]
    },
    povertyLikertComparison: {
      title: "Please tell us how much you agree or disagree with the following statements on poverty reduction in your community.",
      subtitle: "2025-2026 comparison; local government respondents",
      rows: [
        { label: "Our local government is currently implementing poverty reduction initiatives", years: [{ year: "2025", values: [13, 24, 17, 28, 14, 4] }, { year: "2026", values: [11, 22, 16, 30, 16, 5] }] },
        { label: "Leaders in our local government disagree on how to prioritize poverty reduction in our community", years: [{ year: "2025", values: [5, 17, 21, 30, 17, 8] }, { year: "2026", values: [5, 16, 20, 31, 18, 10] }] },
        { label: "My community has a strong proponent of poverty reduction in a position to drive change", years: [{ year: "2025", values: [10, 20, 22, 29, 14, 6] }, { year: "2026", values: [9, 18, 20, 31, 15, 7] }] }
      ]
    },
    aiTool2025: {
      title: "If you were using an AI-powered tool to help plan or implement a new program or policy to improve economic mobility in your community, which of the following would be most helpful to you?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey",
      rows: [
        { label: "A tool that can give me data about my community's conditions", value: 60, count: 694 },
        { label: "A tool that can give me an in-depth overview of potential programs and policies suitable for my community", value: 59, count: 686 },
        { label: "A tool that can put together materials to make the case to my leadership", value: 45, count: 526 },
        { label: "A tool that can connect me with peers in communities similar to mine", value: 40, count: 465 },
        { label: "A chatbot that can answer my questions about economic mobility programs and policies", value: 27, count: 318 },
        { label: "None of the above", value: 20, count: 237 }
      ]
    },
    processLikert2025: {
      title: "Please tell us how much you agree or disagree with the following statements on decision-making processes in your government.",
      subtitle: "2025 only; n=1,182",
      rows: [
        { label: "Community advocates play a key role in shaping our policy agendas", values: [2, 5, 8, 38, 34, 13] },
        { label: "My local government always requires rigorous cost-benefit analyses before trying new programs", values: [5, 11, 18, 29, 27, 10] },
        { label: "Our local government likes to explore totally new ideas to address its challenges", values: [4, 9, 18, 36, 25, 9] },
        { label: "Our local government relies heavily on data to make decisions", values: [4, 13, 19, 37, 21, 6] }
      ]
    },
    internalSupportSegments: [
      { label: "Do not turn to for ideas/support", color: "#d1d1d1" },
      { label: "Support", color: "#86aab4" },
      { label: "Ideas", color: "#346776", dark: true },
      { label: "Not applicable", color: "#6e5676", dark: true }
    ],
    internalSupport2025: {
      title: "Which individuals within your local government do you look to for ideas or support when making decisions about economic mobility?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey",
      rows: [
        { label: "Top elected official", values: [18, 26, 32, 24] },
        { label: "Elected board members", values: [21, 30, 29, 20] },
        { label: "Top management official", values: [14, 28, 36, 22] },
        { label: "Department/agency managers", values: [16, 34, 31, 19] },
        { label: "Frontline staff", values: [22, 35, 24, 19] },
        { label: "Researchers/analysts", values: [26, 24, 22, 28] }
      ]
    },
    roleAvailable2025: {
      title: "Which of the following does your local government have?",
      subtitle: "2025 only; n=1,108",
      rows: [
        { label: "High-level staffer explicitly dedicated to economic mobility / poverty reduction", value: 16, count: 173 },
        { label: "Chief Data Officer", value: 12, count: 128 },
        { label: "Other high-level staffer dedicated to building evidence and overseeing research and evaluation", value: 11, count: 126 },
        { label: "Other high-level staffer explicitly dedicated to equity", value: 9, count: 105 },
        { label: "Chief Equity Officer", value: 8, count: 93 },
        { label: "Chief Innovation Officer", value: 8, count: 87 },
        { label: "Chief Evaluation Officer", value: 5, count: 51 },
        { label: "None of the above", value: 58, count: 643 }
      ]
    },
    partnershipSegments: [
      { label: "No partnership", color: "#d1d1d1" },
      { label: "Not effective", color: "#8b748f", dark: true },
      { label: "Somewhat effective", color: "#b9cdd4" },
      { label: "Very effective", color: "#346776", dark: true },
      { label: "Do not know", color: "#ebe8cc" }
    ],
    partnership2025: {
      title: "Please rate the effectiveness of your partnerships with the following stakeholder groups when delivering on programs in your community.",
      subtitle: "2025 only; this item was not repeated in the 2026 survey",
      rows: [
        { label: "Non-profit and community-based organizations", values: [9, 5, 38, 40, 8] },
        { label: "Businesses/business groups", values: [13, 8, 39, 29, 11] },
        { label: "Community and regional philanthropic organizations", values: [20, 6, 34, 27, 13] },
        { label: "Other local governments", values: [12, 7, 36, 32, 13] },
        { label: "Academic and other research institutions", values: [24, 7, 30, 24, 15] }
      ]
    },
    dataSupport2025: {
      title: "Which do you rely on to help analyze data or provide evidence about economic mobility?",
      subtitle: "2025 only; n=1,149",
      rows: [
        { label: "Our local government staff", value: 65, count: 745 },
        { label: "Professional association(s)", value: 40, count: 459 },
        { label: "Consulting firm", value: 38, count: 433 },
        { label: "Local university, college, or university extension service", value: 37, count: 421 },
        { label: "Community foundation(s)", value: 34, count: 388 },
        { label: "Other nonprofit", value: 26, count: 296 },
        { label: "Regional university extension service(s)", value: 20, count: 226 },
        { label: "National foundation(s)", value: 18, count: 207 },
        { label: "None of the above", value: 8, count: 92 }
      ]
    },
    sources2025: {
      title: "What sources do you use to find out about ways to address economic mobility?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey",
      rows: [
        { label: "Word of mouth from colleagues within the community", value: 58, count: 683 },
        { label: "National professional associations and conferences", value: 52, count: 612 },
        { label: "Word of mouth from peers in a similar position", value: 49, count: 577 },
        { label: "Universities", value: 36, count: 424 },
        { label: "Think tanks / policy research institutes", value: 34, count: 400 },
        { label: "National foundations", value: 29, count: 342 }
      ]
    },
    foundations2025: {
      title: "Which foundations do you look to for ideas or support about economic mobility?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey",
      rows: [
        { label: "Bloomberg Philanthropies", value: 31, count: 365 },
        { label: "Gates Foundation", value: 27, count: 318 },
        { label: "Kresge Foundation", value: 22, count: 259 },
        { label: "Annie E. Casey Foundation", value: 20, count: 236 },
        { label: "Local community foundation", value: 19, count: 224 },
        { label: "None of the above", value: 34, count: 400 }
      ]
    },
    thinkTanks2025: {
      title: "Which think tanks and policy research institutes do you look to for ideas or support about economic mobility?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey",
      rows: [
        { label: "Brookings Institution", value: 30, count: 353 },
        { label: "Urban Institute", value: 27, count: 318 },
        { label: "Aspen Institute", value: 18, count: 212 },
        { label: "RAND Corporation", value: 15, count: 177 },
        { label: "New America", value: 12, count: 141 },
        { label: "None of the above", value: 41, count: 483 }
      ]
    },
    networkMembershipComparison: {
      title: "Are you a member of any of the following national networks?",
      subtitle: "% selecting each network",
      note: "*2026 survey included new responses. Not all 2025 responses were included in 2026.",
      series: [
        { label: "2025", color: "#9f9f9f" },
        { label: "2026", color: "#346776" }
      ],
      rows: [
        { label: "National League of Cities (NLC)", values: [{ value: 29, count: 341 }, { value: 31, count: 264 }] },
        { label: "National Association of Counties (NACo)", values: [{ value: 27, count: 318 }, { value: 28, count: 238 }] },
        { label: "International City/County Management Association (ICMA)", values: [{ value: 23, count: 271 }, { value: 24, count: 204 }] },
        { label: "US Conference of Mayors (USCM)", values: [{ value: 16, count: 188 }, { value: 18, count: 153 }] },
        { label: "Government Alliance on Race and Equity (GARE)", values: [{ value: 13, count: 153 }, { value: 14, count: 119 }] },
        { label: "Local Progress", values: [{ value: 10, count: 118 }, { value: 11, count: 94 }] },
        { label: "National Congress of American Indians (NCAI)", values: [{ value: 5, count: 59 }, null] },
        { label: "Results for America (RFA)*", values: [null, { value: 22, count: 187 }] },
        { label: "American Planning Association (APA)*", values: [null, { value: 20, count: 170 }] },
        { label: "National Association of Regional Councils (NARC)*", values: [null, { value: 16, count: 136 }] },
        { label: "What Works Cities (WWC)*", values: [null, { value: 15, count: 128 }] },
        { label: "Government Finance Officers Association (GFOA)*", values: [null, { value: 14, count: 119 }] },
        { label: "NALEO*", values: [null, { value: 8, count: 68 }] },
        { label: "African American Mayors Association (AAMA)*", values: [null, { value: 6, count: 51 }] },
        { label: "Asian American Government Executives Network (AAGEN)*", values: [null, { value: 4, count: 34 }] }
      ]
    },
    strategicPriorities: {
      title: "Which of the following are your local government's top strategic priorities?",
      subtitle: "% selecting each priority",
      note: "*Rows without both years were available in only one survey wave or were not directly comparable.",
      series: [
        { label: "2025", color: "#9f9f9f" },
        { label: "2026", color: "#346776" }
      ],
      rows: [
        { label: "Economic development", values: [{ value: 71, count: 818 }, { value: 50, count: 426 }] },
        { label: "Public safety", values: [{ value: 67, count: 772 }, { value: 51, count: 434 }] },
        { label: "Housing", values: [{ value: 59, count: 680 }, { value: 67, count: 571 }] },
        { label: "Workforce development and employment", values: [{ value: 41, count: 472 }, { value: 54, count: 460 }] },
        { label: "Infrastructure / high-speed internet access", values: [{ value: 39, count: 449 }, { value: 22, count: 187 }] },
        { label: "Transportation", values: [{ value: 33, count: 380 }, { value: 39, count: 332 }] },
        { label: "Environmental management and sustainability", values: [{ value: 31, count: 357 }, { value: 32, count: 273 }] },
        { label: "Education", values: [{ value: 27, count: 311 }, { value: 49, count: 417 }] },
        { label: "Poverty reduction", values: [{ value: 24, count: 276 }, { value: 46, count: 392 }] },
        { label: "Economic mobility*", values: [null, { value: 44, count: 375 }] },
        { label: "Healthcare", values: [{ value: 19, count: 219 }, { value: 34, count: 290 }] },
        { label: "Childcare", values: [{ value: 15, count: 173 }, { value: 37, count: 315 }] },
        { label: "Public benefits access", values: [{ value: 12, count: 138 }, null] },
        { label: "Racial equity", values: [{ value: 12, count: 138 }, null] },
        { label: "Social justice", values: [{ value: 12, count: 138 }, null] },
        { label: "Immigration", values: [{ value: 5, count: 58 }, { value: 20, count: 170 }] }
      ]
    },
    minorityFocus2025: {
      title: "To best address economic mobility in your community, which of the following groups would you focus on, if any?",
      subtitle: "2025 only; n=1,121",
      rows: [
        { label: "Racial/ethnic groups", value: 38, count: 430, color: "#b2a7b2" },
        { label: "People without a college degree", value: 38, count: 421, color: "#b2a7b2" },
        { label: "I would not focus on any one group", value: 37, count: 412, color: "#b2a7b2" },
        { label: "Immigrants", value: 29, count: 323, color: "#b2a7b2" },
        { label: "Women", value: 26, count: 296, color: "#b2a7b2" },
        { label: "Veterans", value: 26, count: 289, color: "#b2a7b2" },
        { label: "LGBTQ+", value: 13, count: 146, color: "#b2a7b2" },
        { label: "Religious groups", value: 8, count: 95, color: "#b2a7b2" }
      ]
    },
    groupsFacingBarriersComparison: {
      title: "Which of the following groups in your community do you believe face particular barriers to economic mobility?",
      subtitle: "% selecting each group",
      note: "*Rows without both years were available in only one survey wave.",
      series: [
        { label: "2025", color: "#9f9f9f" },
        { label: "2026", color: "#346776" }
      ],
      rows: [
        { label: "Racial/ethnic groups", values: [{ value: 62, count: 600 }, { value: 56, count: 694 }] },
        { label: "Immigrants", values: [{ value: 60, count: 582 }, { value: 45, count: 558 }] },
        { label: "People without a college degree", values: [{ value: 59, count: 569 }, { value: 43, count: 533 }] },
        { label: "Low-income households*", values: [null, { value: 58, count: 719 }] },
        { label: "Women", values: [{ value: 36, count: 352 }, { value: 31, count: 384 }] },
        { label: "Veterans", values: [{ value: 35, count: 337 }, { value: 22, count: 273 }] },
        { label: "LGBTQ+", values: [{ value: 32, count: 311 }, { value: 27, count: 335 }] },
        { label: "Religious groups", values: [{ value: 11, count: 108 }, { value: 13, count: 161 }] },
        { label: "I do not think any specific group faces particular barriers", values: [{ value: 7, count: 68 }, { value: 6, count: 74 }] },
        { label: "Other", values: [{ value: 3, count: 29 }, { value: 4, count: 50 }] }
      ]
    },
    typeGovernment2025: {
      title: "Type of Government",
      subtitle: "2025 respondent profile",
      center: "",
      segments: [
        { label: "City", value: 55, count: 652, color: "#346776" },
        { label: "County", value: 28, count: 334, color: "#b9cdd4" },
        { label: "Town", value: 14, count: 168, color: "#86aab4" },
        { label: "Other", value: 3, count: 36, color: "#d1d1d1" }
      ]
    },
    populationTreemap2025: {
      title: "Population Size",
      subtitle: "Hover over section to see details",
      rows: [
        { label: "Less than 25,000", value: 39, count: 467, color: "#346776" },
        { label: "25,000-49,999", value: 17, count: 201, color: "#9fc0c9" },
        { label: "50,000-99,999", value: 17, count: 196, color: "#9fc0c9" },
        { label: "100,000-249,999", value: 18, count: 214, color: "#b9cdd4" },
        { label: "250,000-499,999", value: 10, count: 119, color: "#d7e1e4" },
        { label: "500,000-1,000,000", value: 7, count: 83, color: "#e6ecee" },
        { label: "Over 1 million", value: 4, count: 48, color: "#eeeeee" }
      ]
    },
    urbanicity2025: {
      title: "Urbanicity",
      subtitle: "2025 respondent profile",
      center: "",
      segments: [
        { label: "Urban", value: 46, count: 472, color: "#86aab4" },
        { label: "Suburban", value: 17, count: 171, color: "#346776" },
        { label: "Rural", value: 37, count: 379, color: "#b9cdd4" }
      ]
    },
    trumpVote2025: {
      title: "Proportion of votes for Donald Trump in the 2024 Presidential election*",
      subtitle: "2025 respondent profile",
      rows: [
        { label: "Less than 50%", value: 40, count: 362 },
        { label: "50% to 65%", value: 34, count: 309 },
        { label: "Over 65%", value: 25, count: 229 }
      ]
    },
    communityPoc2025: {
      title: "Proportion of Community who are People of Color",
      subtitle: "2025 respondent profile",
      rows: [
        { label: "Less than 5%", value: 5, count: 65 },
        { label: "5-10%", value: 16, count: 188 },
        { label: "11-25%", value: 32, count: 384 },
        { label: "26-50%", value: 29, count: 347 },
        { label: "51-75%", value: 12, count: 147 },
        { label: "Over 75%", value: 5, count: 54 }
      ]
    },
    currentPosition2025: {
      title: "Current Position",
      subtitle: "2025 respondent profile",
      rows: [
        { label: "Elected Policymaker", value: 43, count: 506 },
        { label: "Civil Service Leader", value: 42, count: 502 },
        { label: "Appointed Executive", value: 15, count: 177 }
      ]
    },
    department2025: {
      title: "Department*",
      subtitle: "Wave 1 respondents only",
      center: "",
      segments: [
        { label: "Planning/Zoning", value: 23, count: 109, color: "#8f969d" },
        { label: "Economic Development", value: 25, count: 119, color: "#b9cdd4" },
        { label: "Health Services", value: 15, count: 70, color: "#eeeeee" },
        { label: "Finance", value: 8, count: 37, color: "#69707a" },
        { label: "Parks & Recreation", value: 7, count: 34, color: "#346776" },
        { label: "Community Development", value: 9, count: 43, color: "#86aab4" },
        { label: "Public Works", value: 5, count: 24, color: "#d1d1d1" },
        { label: "Other", value: 8, count: 38, color: "#f3f3f3" }
      ]
    },
    tenureRespondent2025: {
      title: "Tenure in Current Role",
      subtitle: "2025 respondent profile",
      rows: [
        { label: "Less than 1 year", value: 7, count: 83 },
        { label: "1-3 years", value: 28, count: 337 },
        { label: "4-6 years", value: 22, count: 255 },
        { label: "7-10 years", value: 13, count: 154 },
        { label: "More than 10 years", value: 25, count: 291 },
        { label: "NA", value: 5, count: 65 }
      ]
    },
    respondentPoc2025: {
      title: "Respondent Racial or Ethnic Background**",
      subtitle: "2025 respondent profile",
      rows: [
        { label: "Person of color", value: 13, count: 135 },
        { label: "Not a person of color", value: 87, count: 899 }
      ]
    },
    stateService2025: {
      title: "Respondent State of Service",
      subtitle: "Top states shown by respondent count",
      rows: [
        { label: "Pennsylvania", value: 6, count: 66 },
        { label: "Michigan", value: 5, count: 63 },
        { label: "Ohio", value: 5, count: 58 },
        { label: "North Carolina", value: 5, count: 57 },
        { label: "New York", value: 5, count: 57 },
        { label: "Texas", value: 5, count: 55 },
        { label: "Wisconsin", value: 4, count: 49 },
        { label: "Illinois", value: 4, count: 44 },
        { label: "Massachusetts", value: 4, count: 42 },
        { label: "Virginia", value: 3, count: 41 },
        { label: "Florida", value: 3, count: 40 },
        { label: "Indiana", value: 3, count: 39 },
        { label: "Missouri", value: 3, count: 32 },
        { label: "Minnesota", value: 3, count: 32 },
        { label: "Georgia", value: 3, count: 32 },
        { label: "Tennessee", value: 3, count: 31 },
        { label: "Colorado", value: 3, count: 30 },
        { label: "Washington", value: 2, count: 25 },
        { label: "Iowa", value: 2, count: 24 }
      ]
    },
    stateHex2025: {
      title: "Respondent State of Service",
      subtitle: "Tile map placeholder in Tableau style",
      rows: [
        5, 13, 25, 7, 7, 32, 49, 63, 57, 42, 12, 7, 8, 6, 3, 24, 44, 39,
        58, 66, 21, 14, 20, 2, 30, 6, 32, 15, 7, 16, 6, 68, 21, 22, 2, 10,
        31, 41, 57, 6, 12, 14, 9, 7, 15, 55, 32, 40, 3
      ]
    },
    serve2025: {
      title: "For which do you serve?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "City", value: 46, count: 541 },
        { label: "Town", value: 18, count: 212 },
        { label: "County", value: 33, count: 388 },
        { label: "Other", value: 3, count: 35 }
      ]
    },
    role2025: {
      title: "Which of the following best describes your role?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "Mayor", value: 21, count: 247 },
        { label: "Council", value: 23, count: 271 },
        { label: "County commissioner / board member", value: 17, count: 200 },
        { label: "Manager / administrator", value: 24, count: 282 },
        { label: "Agency / department / program head", value: 11, count: 129 },
        { label: "Other top elected or management official", value: 4, count: 47 }
      ]
    },
    roleNature2025: {
      title: "Which of the following best describes the nature of your role?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "Political / elected / appointed", value: 69, count: 812 },
        { label: "Career / civil service", value: 24, count: 282 },
        { label: "Nonprofit / consultancy", value: 3, count: 35 },
        { label: "Unsure", value: 4, count: 47 }
      ]
    },
    tenureComparison: {
      title: "How long have you served in your current role?",
      subtitle: "2025-2026 comparison",
      series: [
        { label: "2025", color: "#9f9f9f" },
        { label: "2026", color: "#346776" }
      ],
      rows: [
        { label: "Less than 1 year", values: [{ value: 7, count: 83 }, { value: 8, count: 99 }] },
        { label: "1-3 years", values: [{ value: 28, count: 337 }, { value: 27, count: 335 }] },
        { label: "4-6 years", values: [{ value: 22, count: 255 }, { value: 24, count: 298 }] },
        { label: "7-10 years", values: [{ value: 13, count: 154 }, { value: 18, count: 223 }] },
        { label: "More than 10 years", values: [{ value: 25, count: 291 }, { value: 23, count: 285 }] },
        { label: "NA", values: [{ value: 5, count: 65 }, null] }
      ]
    },
    censusRegion2025: {
      title: "Census region of the community served",
      subtitle: "2025 only; coded from respondent state",
      rows: [
        { label: "South Atlantic", value: 22, count: 259 },
        { label: "East North Central", value: 16, count: 188 },
        { label: "Pacific", value: 14, count: 165 },
        { label: "West South Central", value: 13, count: 153 },
        { label: "Middle Atlantic", value: 11, count: 129 },
        { label: "Mountain", value: 9, count: 106 },
        { label: "West North Central", value: 8, count: 94 },
        { label: "New England", value: 4, count: 47 },
        { label: "East South Central", value: 3, count: 35 }
      ]
    },
    communitySize2025: {
      title: "Approximately, how many people live in the community you serve?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "Less than 25,000", value: 25, count: 294 },
        { label: "25,000-49,999", value: 19, count: 224 },
        { label: "50,000-99,999", value: 17, count: 200 },
        { label: "100,000-249,999", value: 18, count: 212 },
        { label: "250,000-499,999", value: 10, count: 118 },
        { label: "500,000-1,000,000", value: 7, count: 82 },
        { label: "Over 1 million", value: 4, count: 47 }
      ]
    },
    leaderService2025: {
      title: "How do your community's government executive and legislative leaders serve?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "All serve full-time", value: 26, count: 286 },
        { label: "Some serve part-time", value: 60, count: 671 },
        { label: "Volunteer", value: 11, count: 126 },
        { label: "Prefer not to answer", value: 3, count: 36 }
      ]
    },
    donations2025: {
      title: "Does your community receive substantial financial support from major national foundations or philanthropies?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "Yes", value: 24, count: 282 },
        { label: "No", value: 47, count: 553 },
        { label: "I do not know", value: 24, count: 282 },
        { label: "Prefer not to answer", value: 5, count: 59 }
      ]
    },
    federalFunding2025: {
      title: "Roughly what percent of your government's budget comes from federal funding in a typical year?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "Less than 10%", value: 37, count: 435 },
        { label: "10-33%", value: 34, count: 400 },
        { label: "34-50%", value: 13, count: 153 },
        { label: "51-66%", value: 6, count: 71 },
        { label: "More than 66%", value: 4, count: 47 }
      ]
    },
    peopleColor2025: {
      title: "Approximately what percentage of people in your community are people of color?",
      subtitle: "2025 only; respondent best guess",
      rows: [
        { label: "Less than 5%", value: 6, count: 71 },
        { label: "5-10%", value: 9, count: 106 },
        { label: "11-25%", value: 22, count: 259 },
        { label: "26-50%", value: 31, count: 365 },
        { label: "51-75%", value: 21, count: 247 },
        { label: "Over 75%", value: 11, count: 129 }
      ]
    },
    communityEconomics2025: {
      title: "Which best describes your community economically relative to those of similar size in the US?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "More affluent", value: 8, count: 94 },
        { label: "Somewhat more affluent", value: 20, count: 235 },
        { label: "About average", value: 42, count: 494 },
        { label: "Somewhat less affluent", value: 23, count: 271 },
        { label: "Less affluent", value: 7, count: 82 }
      ]
    },
    communityVoting2025: {
      title: "How do the people in your community generally vote?",
      subtitle: "2025 only; this item was not repeated in the 2026 survey instrument",
      rows: [
        { label: "Heavily Republican", value: 16, count: 188 },
        { label: "Modestly Republican", value: 18, count: 212 },
        { label: "Evenly split", value: 21, count: 247 },
        { label: "Modestly Democrat", value: 19, count: 224 },
        { label: "Heavily Democrat", value: 18, count: 212 },
        { label: "Independent / other", value: 5, count: 59 },
        { label: "Prefer not to answer", value: 3, count: 35 }
      ]
    },
    raceEthnicity2025: {
      title: "What is your race or ethnic background?",
      subtitle: "2025 only; select one or more options",
      rows: [
        { label: "White or Caucasian", value: 73, count: 859 },
        { label: "Black / African-American / African", value: 12, count: 141 },
        { label: "Hispanic / Latino / Latina", value: 9, count: 106 },
        { label: "Asian-American / Pacific Islander / Asian", value: 5, count: 59 },
        { label: "American Indian / Native American / Alaska Native", value: 3, count: 35 },
        { label: "Middle Eastern / North African / Arab-American", value: 2, count: 24 },
        { label: "Different identity", value: 2, count: 24 },
        { label: "Decline to state", value: 6, count: 71 }
      ]
    }
  }
};
