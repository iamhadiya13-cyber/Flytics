// Add photos (public/team/<id>.jpg) later; initials are shown until then

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialization: string;
}

export const leadershipIntro =
  "Our leadership team combines deep technical expertise in enterprise data architecture with hands-on experience in cloud transformations. As certified Databricks and Oracle practitioners, we focus on delivering reliable, quiet systems that solve real operational challenges without unnecessary complexity.";

export const leaders: LeaderProfile[] = [
  {
    id: "nikunj-patel",
    name: "Nikunj Patel",
    role: "CEO",
    bio: "Nikunj Patel guides enterprise data strategy and digital transformation at Flytics, helping organizations bridge the gap between complex legacy databases and modern, real-time intelligence.",
    specialization: "Enterprise Strategy, Databricks Lakehouse Architecture, Client Advisory",
  },
  {
    id: "krishna-kant",
    name: "Krishna Kant",
    role: "Director | Sales & Partnerships",
    bio: "Krishna Kant leads sales and partnerships at Flytics, working with clients and with the Databricks and Oracle partner communities so every engagement starts from a clear business goal.",
    specialization: "Client Partnerships, Databricks and Oracle Alliances",
  },
];

export const leadershipValues = [
  {
    title: "Hands-on Expertise",
    description:
      "Our leaders stay actively involved in client architecture and technical strategy rather than managing from a distance.",
  },
  {
    title: "Partner Alignment",
    description:
      "Deeply connected with the Databricks and Oracle technical communities to ensure our clients leverage the latest platform features and best practices.",
  },
  {
    title: "Focus on Value",
    description:
      "Committed to building self-sustaining systems and giving your internal team full ownership upon project completion.",
  },
];
