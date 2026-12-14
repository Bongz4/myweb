"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Download,
  Mail,
  MapPin,
  Phone,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Database,
  GraduationCap,
  Cloud,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PROFILE_IMAGE = "/profile.png";

const profile = {
  fullName: "Lazarus Bongani Senyolo",
  headline: "Data Engineer | Business Intelligence | Enterprise Analytics",
  subheadline:
    "I build reliable data pipelines, cloud-based data solutions and enterprise analytics that turn complex information into actionable insight.",
  about:
    "I am a Data Engineer and analytics professional with a multidisciplinary background in Economics, Econometrics, Business Intelligence and Computer Science. My work sits at the intersection of data engineering and analytics: building dependable data pipelines, shaping data into useful models, and delivering reporting solutions that support better decisions. I began my career in aviation analytics at Air Traffic and Navigation Services, applying econometric forecasting, statistical analysis and KPI monitoring to operational planning and aviation safety. I then moved into enterprise Data and Analytics leadership at Wits Health Consortium (Ezintsha Research Centre), working across finance, clinical research, operations and reporting. In October 2026, I moved into my current Data Engineer role at Altron HealthTech, focusing on data integration, ETL/ELT development, data platforms and data quality across healthcare systems. My academic qualifications include a Bachelor of Computer Science from BITS, India; a Bachelor of Economic Science (Honours); and a Bachelor of Science in Economics, Computational and Applied Mathematics from the University of the Witwatersrand.",
  email: "bonganilazarus4@gmail.com",
  phone: "+27 72 175 1256",
  location: "Johannesburg, South Africa",
};

const strengths = [
  {
    title: "Data Engineering",
    description:
      "Building and orchestrating ETL/ELT workflows, integrating multiple sources and developing dependable data foundations.",
    icon: Database,
  },
  {
    title: "Enterprise Analytics",
    description:
      "Developing data models, semantic layers, KPI frameworks and reporting solutions for business and operational teams.",
    icon: BarChart3,
  },
  {
    title: "Cloud Data Platforms",
    description:
      "Working with cloud data services and modern platforms to support scalable integration, storage and analytics.",
    icon: Cloud,
  },
];

const contributions = [
  "Designed and maintained enterprise Power BI dashboards, semantic models and self-service analytics for financial, operational and research KPIs.",
  "Built and optimised ETL/ELT pipelines integrating financial systems, clinical research platforms, APIs and databases.",
  "Established data quality, validation, profiling, governance and metadata practices to improve data integrity and reporting reliability.",
];

const experience = [
  {
    role: "Data Engineer",
    organisation: "Altron HealthTech",
    period: "October 2026 – Present",
    details: [
      "Design, build and maintain scalable ETL/ELT data pipelines on Databricks and Azure, integrating data from multiple healthcare systems and sources.",
      "Develop and optimise data models, warehouses and repositories supporting analytics, reporting and downstream applications.",
      "Implement data quality, validation and monitoring processes to ensure data integrity, consistency and reliability.",
      "Automate and orchestrate data ingestion and transformation workflows using Apache Airflow, SQL, Python and cloud-based data services.",
      "Collaborate with product, analytics and engineering teams to translate business requirements into robust data solutions.",
      "Apply data governance, security and version-control best practices across data engineering workflows.",
    ],
  },
  {
    role: "Data and Analytics Manager",
    organisation: "Wits Health Consortium – Ezintsha Research Centre",
    period: "September 2023 – September 2026",
    details: [
      "Designed and maintained enterprise Power BI dashboards and self-service analytics to monitor financial, operational and research KPIs.",
      "Developed scalable data models, semantic layers and costing frameworks supporting budgeting, forecasting and financial governance.",
      "Built and optimised ETL/ELT pipelines integrating financial systems, clinical research platforms, APIs and databases.",
      "Implemented data quality, validation, profiling and governance processes to improve integrity and reporting accuracy.",
      "Automated recurring ingestion, transformation and reporting workflows using SQL, Python, Power Query and Power Automate, significantly reducing manual effort.",
      "Designed and maintained centralised data repositories and reporting datasets for BI and operational reporting.",
      "Applied statistical analysis, predictive modelling and machine learning to identify trends and forecast outcomes.",
      "Translated complex data into actionable insights and executive-level recommendations for senior leadership.",
      "Led cross-functional data initiatives with Finance, Operations, Research and IT teams to improve data accessibility and processes.",
      "Established data governance standards, metadata management practices and reporting frameworks to raise organisational data maturity.",
      "Evaluated and implemented cloud-based data and analytics technologies to improve scalability and performance.",
      "Managed delivery of analytics projects aligned with organisational objectives and measurable outcomes.",
      "Mentored team members on data analytics, data engineering, visualisation and data management best practices.",
    ],
  },
  {
    role: "Target Generating Officer",
    organisation: "Air Traffic and Navigation Services (ATNS)",
    period: "April 2018 – November 2021",
    details: [
      "Collaborated with operational teams to analyse flight-track datasets and improve scenario simulations.",
    ],
  },
  {
    role: "Econometrician",
    organisation: "Air Traffic and Navigation Services (ATNS)",
    period: "",
    details: [
      "Analysed aviation safety datasets to support risk analysis and operational planning.",
      "Built econometric forecasting models analysing air traffic demand and trends.",
      "Produced monitoring and evaluation reports for executive leadership and operational units.",
      "Developed KPI monitoring frameworks aligned with international aviation safety guidelines.",
    ],
  },
];

const projects = [
  {
    title: "Enterprise BI & KPI Reporting",
    description:
      "Designed Power BI dashboards, semantic data models and KPI frameworks to improve visibility of financial, operational and research performance.",
  },
  {
    title: "Data Integration & ETL/ELT",
    description:
      "Developed data workflows integrating financial systems, clinical research platforms, APIs and databases, with validation and governance practices.",
  },
  {
    title: "Forecasting & Costing Models",
    description:
      "Applied econometric and analytical methods to forecasting, budgeting, costing frameworks and performance monitoring.",
  },
];

const expertise = [
  {
    category: "Data Engineering & Programming",
    tools: "Python, SQL, ETL/ELT, Apache Airflow",
  },
  {
    category: "Cloud & Data Platforms",
    tools: "Microsoft Azure Storage, Azure SQL Database, Azure Data Factory, Azure Synapse Analytics, Azure Active Directory; AWS S3, Glue, Redshift and Athena; Databricks; Microsoft Fabric",
  },
  {
    category: "Business Intelligence",
    tools: "Power BI Desktop and Service, DAX, Power Query, Semantic Models, Dataflows",
  },
  {
    category: "Data Integration & Automation",
    tools: "Apache Airflow, Azure Data Factory, Power Automate, Microsoft Power Platform",
  },
  {
    category: "Data & Productivity Tools",
    tools: "Microsoft SQL Server, Excel (Power Query, Power Pivot, PivotTables), Copilot for Microsoft 365 / Power BI, Teams, SharePoint, Azure DevOps (Version Control)",
  },
];

const education = [
  {
    qualification: "Bachelor of Computer Science",
    institution: "Birla Institute of Technology and Science (BITS), India",
  },
  {
    qualification: "Bachelor of Economic Science (Honours)",
    institution: "University of the Witwatersrand, South Africa",
  },
  {
    qualification:
      "Bachelor of Science – Economics, Computational and Applied Mathematics",
    institution: "University of the Witwatersrand, South Africa",
  },
];

const pages = ["Home", "About", "Projects", "Contact"];

type SectionLabelProps = {
  children: React.ReactNode;
};

function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-amber-800">
      {children}
    </div>
  );
}

export default function PortfolioCvWebsite() {
  const [page, setPage] = useState(0);

  const nextPage = () => setPage((prev) => Math.min(prev + 1, pages.length - 1));
  const prevPage = () => setPage((prev) => Math.max(prev - 1, 0));

  const renderPage = () => {
    switch (pages[page]) {
      case "Home":
        return (
          <div className="space-y-12">
            <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <SectionLabel>Professional Profile</SectionLabel>
                <h1 className="max-w-3xl text-5xl font-bold tracking-[-0.04em] text-slate-950 md:text-7xl leading-[0.98]">
                  {profile.fullName}
                </h1>
                <p className="mt-5 text-2xl font-semibold text-slate-800 md:text-3xl">
                  {profile.headline}
                </p>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700 md:text-xl">
                  {profile.subheadline}
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Button
                    asChild
                    className="rounded-md bg-amber-700 px-8 py-6 text-white shadow-[0_14px_35px_rgba(120,53,15,0.22)] hover:bg-amber-800"
                  >
                    <a href="/cv.pdf" download="Lazarus_Bongani_Senyolo_CV.pdf">
                      Download CV <Download className="ml-2 h-4 w-4" />
                    </a>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setPage(2)}
                    className="rounded-md border-amber-200 px-8 py-6 font-medium text-amber-800 hover:bg-amber-50"
                  >
                    View Projects <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="relative w-full max-w-xs">
                  <div className="absolute -inset-4 bg-amber-200/40 blur-2xl" />
                  <div className="relative border border-amber-200 bg-white p-3 shadow-[0_20px_50px_rgba(120,53,15,0.18)] rounded-md">
                    <img
                      src={PROFILE_IMAGE}
                      alt="Lazarus Bongani Senyolo"
                      className="w-full rounded-sm object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-3">
              {strengths.map((item) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={item.title}
                    className="rounded-md border-amber-200 bg-white shadow-[0_14px_35px_rgba(15,23,42,0.06)]"
                  >
                    <CardHeader>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-amber-700 text-white shadow-lg">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-xl font-semibold text-slate-950">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-base leading-7 text-slate-700">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </section>
          </div>
        );

      case "About":
        return (
          <div className="space-y-12">
            <section className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="overflow-hidden rounded-md border border-amber-200 bg-white p-3 shadow-[0_20px_50px_rgba(120,53,15,0.14)]">
                <div className="aspect-[4/5] overflow-hidden rounded-sm">
                  <img
                    src={PROFILE_IMAGE}
                    alt="Lazarus Bongani Senyolo"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <SectionLabel>About</SectionLabel>
                <h2 className="text-4xl font-bold tracking-[-0.03em] text-slate-950 md:text-5xl">
                  From economic analysis to engineering data solutions.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                  {profile.about}
                </p>
                <div className="mt-8 border-l-4 border-amber-700 pl-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800">
                    Selected contributions
                  </p>
                  <div className="mt-4 space-y-4">
                    {contributions.map((item) => (
                      <p key={item} className="text-base leading-7 text-slate-700">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section>
              <SectionLabel>Career History</SectionLabel>
              <h2 className="mb-8 text-3xl font-bold tracking-[-0.03em] text-slate-950 md:text-4xl">
                Professional experience.
              </h2>
              <div className="space-y-5">
                {experience.map((item) => (
                  <Card
                    key={item.role + item.organisation}
                    className="rounded-md border-amber-200 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.05)]"
                  >
                    <CardHeader>
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <CardTitle className="text-xl font-semibold text-slate-950">
                            {item.role}
                          </CardTitle>
                          <p className="mt-1 text-base font-medium text-amber-800">
                            {item.organisation}
                          </p>
                        </div>
                        {item.period && (
                          <p className="text-sm font-medium text-slate-500">
                            {item.period}
                          </p>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-slate-700">
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <SectionLabel>Technical Expertise</SectionLabel>
                <div className="space-y-4">
                  {expertise.map((item) => (
                    <div
                      key={item.category}
                      className="rounded-md border border-amber-200 bg-white p-5"
                    >
                      <h3 className="font-semibold text-slate-950">
                        {item.category}
                      </h3>
                      <p className="mt-2 leading-7 text-slate-700">{item.tools}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <SectionLabel>Education</SectionLabel>
                <div className="space-y-4">
                  {education.map((item) => (
                    <div
                      key={item.qualification}
                      className="rounded-md border border-amber-200 bg-white p-5"
                    >
                      <div className="flex gap-3">
                        <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-amber-800" />
                        <div>
                          <h3 className="font-semibold leading-6 text-slate-950">
                            {item.qualification}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {item.institution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );

      case "Projects":
        return (
          <div>
            <SectionLabel>Professional Capabilities</SectionLabel>
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl font-bold tracking-[-0.03em] text-slate-950 md:text-5xl">
                  Data engineering and analytics capabilities.
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
                  Core areas of work drawn from my professional experience across healthcare, finance, operations and research.
                </p>
              </div>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {projects.map((project) => (
                <Card
                  key={project.title}
                  className="rounded-md border-amber-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.07)] transition hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-amber-700 text-white shadow-md">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-slate-950">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-base leading-7 text-slate-700">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case "Contact":
        return (
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <SectionLabel>Contact</SectionLabel>
              <h2 className="text-4xl font-bold tracking-[-0.03em] text-slate-950 md:text-5xl">
                Let’s connect.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
                I welcome conversations about data engineering, cloud data platforms, enterprise analytics and opportunities to build useful data solutions.
              </p>
            </div>
            <div className="rounded-md border border-amber-200 bg-white p-8 shadow-[0_20px_50px_rgba(120,53,15,0.10)]">
              <div className="space-y-5 text-slate-800">
                <div className="flex items-center gap-3 border-b border-amber-100 pb-4">
                  <Mail className="h-5 w-5 text-amber-800" />
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center gap-3 border-b border-amber-100 pb-4">
                  <Phone className="h-5 w-5 text-amber-800" />
                  <span>{profile.phone}</span>
                </div>
                <div className="flex items-center gap-3 border-b border-amber-100 pb-4">
                  <MapPin className="h-5 w-5 text-amber-800" />
                  <span>{profile.location}</span>
                </div>

                <div className="pt-4 space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800">
                    Social Profiles
                  </p>
                  <div className="space-y-3">
                    <a href="https://facebook.com/bongani.senyolo" target="_blank" rel="noopener noreferrer" className="block">
                      <div className="flex items-center justify-between rounded-md border border-amber-200 bg-amber-50 px-4 py-3 transition hover:bg-amber-100">
                        <span className="font-medium text-amber-800">Facebook</span>
                        <ArrowRight className="h-4 w-4 text-amber-800" />
                      </div>
                    </a>
                    <a href="https://www.linkedin.com/in/lazarus-bongani-senyolo-bb039914a/" target="_blank" rel="noopener noreferrer" className="block">
                      <div className="flex items-center justify-between rounded-md border border-amber-200 bg-amber-50 px-4 py-3 transition hover:bg-amber-100">
                        <span className="font-medium text-amber-800">LinkedIn</span>
                        <ArrowRight className="h-4 w-4 text-amber-800" />
                      </div>
                    </a>
                    <a href="https://github.com/Bongz4" target="_blank" rel="noopener noreferrer" className="block">
                      <div className="flex items-center justify-between rounded-md border border-amber-200 bg-amber-50 px-4 py-3 transition hover:bg-amber-100">
                        <span className="font-medium text-amber-800">GitHub</span>
                        <ArrowRight className="h-4 w-4 text-amber-800" />
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] px-6 py-8 text-slate-900 md:px-10 md:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 border-b border-amber-200 pb-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800">
                Personal Website
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                {profile.fullName}
              </h1>
            </div>
            <nav className="flex flex-wrap gap-2">
              {pages.map((item, index) => (
                <Button
                  key={item}
                  onClick={() => setPage(index)}
                  variant="outline"
                  className={`rounded-md px-5 font-medium ${
                    page === index
                      ? "border-amber-700 bg-amber-700 text-white hover:bg-amber-800"
                      : "border-amber-200 bg-white text-amber-800 hover:bg-amber-50"
                  }`}
                >
                  {item}
                </Button>
              ))}
            </nav>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-12 border-t border-amber-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-amber-800">
              Page {page + 1} of {pages.length}
            </p>
            <div className="flex gap-3">
              <Button
                onClick={prevPage}
                disabled={page === 0}
                variant="outline"
                className="rounded-md border-amber-200 bg-white text-amber-800 hover:bg-amber-50"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button
                onClick={nextPage}
                disabled={page === pages.length - 1}
                className="rounded-md bg-amber-700 text-white shadow hover:bg-amber-800"
              >
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
