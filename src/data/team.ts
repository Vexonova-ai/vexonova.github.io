export interface Member {
  name: string;
  handle: string;
  role: string;
  bio?: string;
}

export const featured: { group: string; members: Member[] }[] = [
  {
    group: "Leadership",
    members: [
      { name: "Amir Mohammad Hatamzadeh", handle: "hatamzadeh86", role: "Founder & CEO", bio: "Sets the organization's vision and direction." },
      { name: "Hossein Heydari", handle: "HosseinHeydari2004", role: "Co-Founder & CTO", bio: "Leads technical direction and GitHub operations, including repository management and cross-team coordination." },
    ],
  },
  {
    group: "Strategic & Technical Advisory",
    members: [{ name: "Farid Jabari Maleki", handle: "faridjb", role: "Strategic & Technical Advisor", bio: "Advises the leadership team on technical decisions and long-term engineering plans." }],
  },
  {
    group: "Client Relations",
    members: [{ name: "Sami Scooter", handle: "samiscooter", role: "Technical & Client Relations Advisor", bio: "Supports client communication, requirements gathering and technical discussions." }],
  },
  {
    group: "Executive Coordination",
    members: [{ name: "Eyna Shabani", handle: "Eyna-A", role: "Executive Coordinator & Community Manager", bio: "Coordinates organization operations and supports project contributors." }],
  },
  {
    group: "Strategic Partnerships",
    members: [{ name: "Mahsa Shadi", handle: "Mahsa-Shadi", role: "Director of Strategic Partnerships", bio: "Leads external relations and partnerships with organizations, universities and open-source communities." }],
  },
];

const directory = [
  ["Ahmad JeddiZahed", "AhmadJeddi"],
  ["Alireza Taherkho", "Alireza-Taherkho"],
  ["Ali Sattari", "AliSattari1"],
  ["Camelia", "cmliaa"],
  ["Erfan Jenab", "Erfanjenab"],
  ["Farshad Zargari", "farshadz1997"],
  ["Maral Farahmandfar", "MaralFarahmandfar"],
  ["Mohadese Mohamadiha", "Mohii722"],
  ["Negin", "negin20000"],
  ["Nelisa Zarenejad", "Nellshere"],
  ["Sanay & Sonay Hajirezaei", "Mhajirezaei"],
  ["Seyede Reyhane Khorashadizade", "Seyede-Reyhane-Khorashadizade"],
  ["Faribanass", "faribanass"],
  ["Fatemeh", "SabzkariFatemeh"],
  ["Mohammdz1997", "mohammdz1997"],
  ["Nastaranyavari", "Nastaranyavari"],
  ["behradtbr", "behradtbr"],
];

export const core: Member[] = directory.map(([name, handle]) => ({ name, handle, role: "Core Member" }));
