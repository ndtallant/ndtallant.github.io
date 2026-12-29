export type ResumeEntry = {
  title: string;
  organization: string;
  dates?: string;
  description: string | readonly string[];
};

export const experience: readonly ResumeEntry[] = [
  {
    title: "Engineering Manager, AI Platform",
    organization: "Turquoise",
    dates: "Present",
    description:
      "I manage the AI platform team at Turquoise, a company working to simplify healthcare finances.",
  },
  {
    title: "Senior Software Engineer",
    organization: "Recidiviz · Remote",
    description:
      "Recidiviz builds open-source tools to help the criminal justice system improve outcomes, identify people who have earned release, prevent avoidable admissions, and reduce racial disparities.",
  },
  {
    title: "Lead Software Engineer",
    organization: "Omelas · Remote",
    dates: "March–October 2023",
    description: [
      "Maintained data ingestion and ETL pipelines that processed hundreds of thousands of propaganda documents per day.",
      "Deployed and maintained machine learning models through REST APIs and containerized batch services, using Hugging Face Transformers, PyTorch, and spaCy.",
      "Managed and mentored teammates.",
    ],
  },
  {
    title: "Senior Data Engineer",
    organization: "Omelas · Remote",
    dates: "2020–2022",
    description:
      "Built and maintained serverless pipelines for collecting online propaganda worldwide and deployed machine learning models for media analysis.",
  },
  {
    title: "Civic Innovation Fellow",
    organization: "U.S. Special Operations Command · Washington, D.C.",
    dates: "2020",
    description:
      "Built data science products for U.S. Special Operations Command using media relevant to special operations.",
  },
  {
    title: "Geospatial Data Scientist",
    organization: "UChicago Political Science · Chicago, IL",
    dates: "2019–2020",
    description:
      "Built spatial datasets on land reform in postwar Italy and evaluated those policies using a spatial regression discontinuity design.",
  },
  {
    title: "Data & Governance Fellow",
    organization: "UChicago Consortium on School Research · Chicago, IL",
    dates: "2018–2019",
    description:
      "Studied the implementation of Common Core standards in Chicago Public Schools using hierarchical linear modeling and a decade of administrative data.",
  },
];
