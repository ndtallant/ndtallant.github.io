type ExperienceEntry = {
  title: string;
  dates?: string;
  organization: string;
  description: string | readonly string[];
};

export const experience: readonly ExperienceEntry[] = [
  {
    title: "Engineering Manager, AI Platform",
    dates: "Present",
    organization: "Turquoise",
    description:
      "I manage the AI platform team at Turquoise, a company working to simplify healthcare finances.",
  },
  {
    title: "Senior Software Engineer",
    organization: "Recidiviz, Remote",
    description:
      "Recidiviz is building a common, open-source, technical infrastructure to help the criminal justice system achieve better outcomes (both for the public and those within the system). With the right tools, we can surface earned releases for incarcerated people, prevent avoidable admissions, and reduce racial disparities.",
  },
  {
    title: "Lead Software Engineer",
    dates: "March, 2023-October, 2023",
    organization: "Omelas, Remote",
    description: [
      "Maintain the ingestion and ETL of hundreds of thousands of propaganda documents a day.",
      "Deploy and maintain machine learning models through REST APIs and containerized batching services. Models are fine tuned from HuggingFace transformers, PyTorch, and spaCy open source models.",
      "Directly manage and mentor other members of the team.",
    ],
  },
  {
    title: "Senior Data Engineer",
    dates: "2020-2022",
    organization: "Omelas, Remote",
    description:
      "Construct and maintain serverless data ingestion pipelines for global online propaganda, as well as deploy machine learning models into production for analysis of media.",
  },
  {
    title: "Civic Innovation Fellow",
    dates: "2020",
    organization: "US SOCOM, Washington D.C.",
    description:
      "Created data science products for US Special Operations Command utilizing media of interest to special operations.",
  },
  {
    title: "Geospatial Data Scientist",
    dates: "2019 - 2020",
    organization: "UChicago Political Science, Chicago, IL",
    description:
      "Created and combined spatial data concerning land reform policies in post-WWII Italy, and evaluated those policies through a spatial regression discontinuity design.",
  },
  {
    title: "Data & Governance Fellow",
    dates: "2018 - 2019",
    organization: "UChicago Consortium on School Research, Chicago, IL",
    description:
      "Researched the implementation of Common Core State Standards within Chicago Public Schools by utilizing hierarchical linear modeling and a decade administrative data.",
  },
];
