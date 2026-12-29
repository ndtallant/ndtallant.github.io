export type RoleEntry = {
  title: string;
  dates?: string;
  description: string | readonly string[];
};

export type CompanyEntry = {
  name: string;
  location?: string;
  dates?: string;
  roles: readonly [RoleEntry, ...RoleEntry[]];
};

export const experience: readonly CompanyEntry[] = [
  {
    name: "Turquoise",
    dates: "Present",
    roles: [
      {
        title: "Engineering Manager, AI Platform",
        dates: "Present",
        description:
          "I manage the AI platform team at Turquoise, a company working to simplify healthcare finances.",
      },
    ],
  },
  {
    name: "Recidiviz",
    location: "Remote",
    roles: [
      {
        title: "Senior Software Engineer",
        description:
          "Recidiviz builds open-source tools to help the criminal justice system improve outcomes, identify people who have earned release, prevent avoidable admissions, and reduce racial disparities.",
      },
    ],
  },
  {
    name: "Omelas",
    location: "Remote",
    dates: "2020–2022; March–October 2023",
    roles: [
      {
        title: "Lead Software Engineer",
        dates: "March–October 2023",
        description: [
          "Maintained data ingestion and ETL pipelines that processed hundreds of thousands of propaganda documents per day.",
          "Deployed and maintained machine learning models through REST APIs and containerized batch services, using Hugging Face Transformers, PyTorch, and spaCy.",
          "Managed and mentored teammates.",
        ],
      },
      {
        title: "Senior Data Engineer",
        dates: "2020–2022",
        description:
          "Built and maintained serverless pipelines for collecting online propaganda worldwide and deployed machine learning models for media analysis.",
      },
    ],
  },
  {
    name: "U.S. Special Operations Command",
    location: "Washington, D.C.",
    dates: "2020",
    roles: [
      {
        title: "Civic Innovation Fellow",
        dates: "2020",
        description:
          "Built data science products for U.S. Special Operations Command using media relevant to special operations.",
      },
    ],
  },
  {
    name: "UChicago Political Science",
    location: "Chicago, IL",
    dates: "2019–2020",
    roles: [
      {
        title: "Geospatial Data Scientist",
        dates: "2019–2020",
        description:
          "Built spatial datasets on land reform in postwar Italy and evaluated those policies using a spatial regression discontinuity design.",
      },
    ],
  },
  {
    name: "UChicago Consortium on School Research",
    location: "Chicago, IL",
    dates: "2018–2019",
    roles: [
      {
        title: "Data & Governance Fellow",
        dates: "2018–2019",
        description:
          "Studied the implementation of Common Core standards in Chicago Public Schools using hierarchical linear modeling and a decade of administrative data.",
      },
    ],
  },
];
