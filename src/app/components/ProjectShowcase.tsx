import { ImageWithFallback } from "./figma/ImageWithFallback";
import { FileText } from "lucide-react";

interface ProjectShowcaseProps {
  images: string[];
  title: string;
  description: string;
  driveUrl?: string;
  year?: string;
}

export function ProjectShowcase({ images, title, description, driveUrl, year }: ProjectShowcaseProps) {
  return (
    <div className="min-h-screen bg-white p-12 md:p-16 lg:p-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">Featured Project</h4>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
            <div className="flex-1">
              <h3 className="text-4xl md:text-6xl mb-4">{title}</h3>
              <p className="text-gray-600 leading-relaxed max-w-2xl mb-4">{description}</p>
              {driveUrl && (
                <a
                  href={driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 mt-2 border border-black hover:bg-black hover:text-white transition-colors text-sm"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Technical Project</span>
                </a>
              )}
            </div>
            <div className="text-left md:text-right text-sm text-gray-500">
              <p>{year || "2025"}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {images.map((imageUrl, index) => (
            <div 
              key={index} 
              className={`bg-gray-100 flex items-center justify-center ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <ImageWithFallback
                src={imageUrl}
                alt={`${title} - View ${index + 1}`}
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}