export type Portfolio = {
  fullName: string;
  title: string;
  location?: string;
  summary: string;
  expertise: Array<{
    title: string;
    subtitle: string;
    bullets: string[];
  }>;
  projects: Array<{
    slug: string;
    title: string;
    category: string;
    description: string;
    tags: string[];
    repoUrl?: string;
    liveUrl?: string;
    featured?: boolean;
  }>;
  experience: Array<{
    company: string;
    role: string;
    location?: string;
    start: string; // YYYY-MM
    end?: string; // YYYY-MM
    bullets: string[];
    stack: string[];
  }>;
  contact: {
    email?: string;
    github?: string;
    linkedin?: string;
    instagram?: string;
  };
};

export const portfolio: Portfolio = {
  fullName: "[Ceren KARABAĞ]",
  title: "Software Engineer • Frontend & Full‑stack",
  location: "Turkey",
  summary:
    "Projelerimi, deneyimlerimi ve CV’mi tek yerde toplayan kişisel portföy. Buradaki içerikler chatbot tarafından da referans alınır.",
  expertise: [
    {
      title: "Software Development",
      subtitle: "OOP + Functional",
      bullets: ["TypeScript", "JavaScript", "Node.js", "SQL"],
    },
    {
      title: "Frontend Dev",
      subtitle: "React, Next.js",
      bullets: ["UI/UX odaklı", "Performans", "Component tasarımı"],
    },
    {
      title: "3D / Creative",
      subtitle: "Three.js / R3F",
      bullets: ["Pointer etkileşimi", "Micro‑interactions", "WebGL"],
    },
  ],
  projects: [
    {
      slug: "featured-project",
      title: "Featured Project",
      category: "Web Development",
      description:
        "Bu alanı senin projelerinle dolduracağız. Şimdilik örnek kart.",
      tags: ["Next.js", "Prisma", "Postgres"],
      featured: true,
    },
  ],
  experience: [
    {
      company: "Company Name",
      role: "Role / Title",
      location: "Remote / City",
      start: "2024-01",
      bullets: [
        "Bu alanı gerçek deneyim maddelerinle dolduracağız.",
        "Ölçeklenebilir uygulamalar, UI/UX ve performans odaklı çalışma.",
      ],
      stack: ["TS", "React", "Next.js"],
    },
  ],
  contact: {
    email: "[email protected]",
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
    instagram: "https://instagram.com/username",
  },
};

