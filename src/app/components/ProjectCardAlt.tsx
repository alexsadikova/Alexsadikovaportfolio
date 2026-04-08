import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Instagram, ExternalLink } from "lucide-react";

interface ProjectCardAltProps {
  title: string;
  location: string;
  year: string;
  category: string;
  images: string[];
  instagramUrl?: string;
  websiteUrl?: string;
}

export function ProjectCardAlt({ 
  title, 
  location, 
  year, 
  category, 
  images,
  instagramUrl,
  websiteUrl
}: ProjectCardAltProps) {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        {/* Project Header */}
        <div className="border-b border-gray-200 pb-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">{category}</p>
              <h2 className="text-5xl md:text-7xl mb-3">{title}</h2>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{location}</span>
                <span>·</span>
                <span>{year}</span>
              </div>
            </div>
            
            {/* Social Links */}
            {(instagramUrl || websiteUrl) && (
              <div className="flex gap-3">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 border border-gray-300 hover:border-black transition-colors text-sm"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>View on Instagram</span>
                  </a>
                )}
                {websiteUrl && (
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 border border-gray-300 hover:border-black transition-colors text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Website</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Image - Full Width */}
          <div className="md:col-span-12 bg-gray-50">
            <ImageWithFallback
              src={images[0]}
              alt={`${title} - Main view`}
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Secondary Images Grid */}
          {images.length > 1 && (
            <>
              <div className="md:col-span-7 bg-gray-50">
                <ImageWithFallback
                  src={images[1]}
                  alt={`${title} - View 2`}
                  className="w-full h-auto object-contain"
                />
              </div>
              {images[2] && (
                <div className="md:col-span-5 bg-gray-50">
                  <ImageWithFallback
                    src={images[2]}
                    alt={`${title} - View 3`}
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}
            </>
          )}

          {/* Additional Images */}
          {images.slice(3).map((img, idx) => (
            <div key={idx} className="md:col-span-6 bg-gray-50">
              <ImageWithFallback
                src={img}
                alt={`${title} - View ${idx + 4}`}
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
