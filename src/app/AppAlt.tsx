import { CoverPageAlt } from "./components/CoverPageAlt";
import { AboutSectionAlt } from "./components/AboutSectionAlt";
import { ProjectCardAlt } from "./components/ProjectCardAlt";
import { ContactSectionAlt } from "./components/ContactSectionAlt";

import kasImage1 from "figma:asset/7671424d62786d6933a8ea17f4f96269ed7d166f.png";
import kasImage2 from "figma:asset/f541ec114a4492186e784f6931a4e0f356586583.png";
import kasImage3 from "figma:asset/668366454de6f3ca72e315430a563d4b3eef08f0.png";
import kasImage4 from "figma:asset/595f0f281023fcdf449f2f35f2e7a0a8fb1b9762.png";

export default function AppAlt() {
  const projects = [
    {
      title: "Coastal Residence",
      location: "Waterfront, California",
      year: "2026",
      category: "Residential",
      images: [
        "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzczNzI0OTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1720247520881-672bc136da8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBsaXZpbmclMjByb29tJTIwZGVzaWdufGVufDF8fHx8MTc3Mzc0MjM3MHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1658280911730-467b4764c09c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwbWFyYmxlfGVufDF8fHx8MTc3Mzc0MjM3MHww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1610307522657-8c0304960189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGRlc2lnbnxlbnwxfHx8fDE3NzM2ODk4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    {
      title: "KAS Boutique Store",
      location: "Design District",
      year: "2025",
      category: "Retail",
      images: [kasImage1, kasImage2, kasImage3, kasImage4],
      instagramUrl: "https://instagram.com/kas.brand",
      websiteUrl: "https://www.kasbrand.com",
    },
    {
      title: "Urban Penthouse",
      location: "Manhattan, New York",
      year: "2026",
      category: "Residential",
      images: [
        "https://images.unsplash.com/photo-1768765170694-9df20303257f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb25jcmV0ZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzM3NDIzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1642976975710-1d8890dbf5ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZW50aG91c2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzM3NTg4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGluaW5nJTIwcm9vbXxlbnwxfHx8fDE3NzM3NDU1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    {
      title: "Contemporary Office",
      location: "San Francisco, California",
      year: "2025",
      category: "Commercial",
      images: [
        "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzczNzQwNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1771270759486-1f7703945072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBvZmZpY2UlMjBkZXNpZ258ZW58MXx8fHwxNzczNzU4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1764793184370-0a8345119aa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBzdGFpcmNhc2UlMjBkZXNpZ258ZW58MXx8fHwxNzczNzQ0MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
    {
      title: "Modernist Villa",
      location: "Los Angeles, California",
      year: "2024",
      category: "Residential",
      images: [
        "https://images.unsplash.com/photo-1671250056971-49b560c1a3af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZmFjYWRlJTIwbW9kZXJufGVufDF8fHx8MTc3Mzc0MjM3MXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1622015663381-d2e05ae91b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3Mzc1ODgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1614057695465-14b7b7a798ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZXJyYWNlJTIwZGVzaWdufGVufDF8fHx8MTc3Mzc1ODgxMHww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Cover Page */}
      <CoverPageAlt />

      {/* About Section */}
      <AboutSectionAlt />

      {/* Projects */}
      {projects.map((project, index) => (
        <ProjectCardAlt
          key={index}
          title={project.title}
          location={project.location}
          year={project.year}
          category={project.category}
          images={project.images}
          instagramUrl={project.instagramUrl}
          websiteUrl={project.websiteUrl}
        />
      ))}

      {/* Contact Section */}
      <ContactSectionAlt />
    </div>
  );
}
