// Add photos (public/team/<id>.jpg) later; initials are shown until then

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialization: string;
}

export const leadershipIntro =
  "Our leaders work with clients to plan cloud migrations, design data platforms, and connect technical decisions to business goals.";

export const leaders: LeaderProfile[] = [
  {
    id: "nikunj-patel",
    name: "Nikunj Patel",
    role: "CEO",
    bio: "Nikunj helps clients move from legacy databases to cloud platforms that support real-time reporting.",
    specialization: "Enterprise Strategy, Databricks Lakehouse Architecture, Client Advisory",
  },
  {
    id: "krishna-kant",
    name: "Krishna Kant",
    role: "Director | Sales & Partnerships",
    bio: "Krishna works with clients and technology partners to define project goals and choose the right tools.",
    specialization: "Client Partnerships, Databricks, Oracle, and the Claude Partner Network",
  },
];

export const leadershipValues = [
  {
    title: "Hands-on Expertise",
    description:
      "Our leaders join architecture reviews and help teams make technical decisions.",
  },
  {
    title: "Partner Alignment",
    description:
      "We work with Databricks, Oracle, and the Claude Partner Network to bring data engineering and AI to client projects.",
  },
  {
    title: "Focus on Value",
    description:
      "We train your team to manage and improve the systems we build together.",
  },
];
