import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Instagram, ExternalLink, FileText } from "lucide-react";

interface ProjectCardProps {
  title: string;
  location: string;
  year: string;
  category: string;
  images: string[];
  layout?: "left" | "right" | "full" | "asymmetric" | "staggered" | "magazine";
  instagramUrl?: string;
  websiteUrl?: string;
  technicalProjectUrl?: string;
  description?: string;
}

export function ProjectCard({ 
  title, 
  location, 
  year, 
  category, 
  images,
  layout = "full",
  instagramUrl,
  websiteUrl,
  technicalProjectUrl,
  description
}: ProjectCardProps) {
  // Asymmetric Layout: Large image top, two smaller below in grid
  if (layout === "asymmetric") {
    return (
      <div className="min-h-screen bg-white p-12 md:p-16 lg:p-24 flex items-center">
        <div className="w-full">
          <div className="mb-8">
            <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">{category}</h4>
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
              <div className="flex-1">
                <h3 className="text-4xl md:text-6xl mb-4">{title}</h3>
                {description && (
                  <p className="text-gray-600 leading-relaxed max-w-2xl mb-4">
                    {description}
                  </p>
                )}
                {technicalProjectUrl && (
                  <a
                    href={technicalProjectUrl}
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
                <p>{year}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="w-full">
              <ImageWithFallback
                src={images[0]}
                alt={`${title} - Main view`}
                className="w-full h-auto"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {images.slice(1, 3).map((img, idx) => (
                  <div key={idx} className="bg-gray-100 flex items-center justify-center min-h-[350px]">
                    <ImageWithFallback
                      src={img}
                      alt={`${title} - View ${idx + 2}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Staggered Layout: Images at different widths with text flow
  if (layout === "staggered") {
    return (
      <div className="min-h-screen bg-white p-12 md:p-16 lg:p-24 flex items-center">
        <div className="w-full">
          <div className="mb-12">
            <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">{category}</h4>
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
              <div className="flex-1">
                <h3 className="text-4xl md:text-5xl mb-4">{title}</h3>
                {description && (
                  <p className="text-gray-600 leading-relaxed max-w-2xl mb-4">
                    {description}
                  </p>
                )}
                {technicalProjectUrl && (
                  <a
                    href={technicalProjectUrl}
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
                <p>{year}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            {/* Main large image */}
            <div className="w-full">
              <ImageWithFallback
                src={images[0]}
                alt={`${title} - Main view`}
                className="w-full h-auto"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
            
            {/* Three column grid for images 2, 3, 4 */}
            {images.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                <div className="overflow-hidden h-[450px]">
                  <ImageWithFallback
                    src={images[1]}
                    alt={`${title} - View 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="md:col-span-2 overflow-hidden h-[450px]">
                  <ImageWithFallback
                    src={images[2]}
                    alt={`${title} - View 3`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden h-[450px]">
                  <ImageWithFallback
                    src={images[3]}
                    alt={`${title} - View 4`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            )}

            {/* Additional images if any */}
            {images.length > 4 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {images.slice(4, 6).map((img, idx) => (
                  <div key={idx} className="h-[350px] overflow-hidden">
                    <ImageWithFallback
                      src={img}
                      alt={`${title} - View ${idx + 5}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Final wide image if available */}
            {images.length > 6 && (
              <div className="w-full h-[450px] overflow-hidden">
                <ImageWithFallback
                  src={images[6]}
                  alt={`${title} - View 7`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Magazine Layout: Horizontal split with text integrated
  if (layout === "magazine") {
    return (
      <div className="min-h-screen bg-white p-12 md:p-16 lg:p-24 flex items-center">
        <div className="w-full space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-end">
            <div className="md:col-span-3 bg-gray-100 flex items-center justify-center">
              <ImageWithFallback
                src={images[0]}
                alt={`${title} - Main view`}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="md:col-span-2 space-y-4 relative">
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500">{category}</h4>
              <h3 className="text-3xl md:text-4xl">{title}</h3>
              <div className="h-px w-12 bg-black"></div>
              {description && (
                <p className="text-gray-600 leading-relaxed text-sm">
                  {description}
                </p>
              )}
              <div className="flex justify-between items-end gap-4">
                <div className="flex flex-col gap-3">
                  {instagramUrl && (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors text-sm"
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
                      className="inline-flex items-center gap-2 px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Visit Website</span>
                    </a>
                  )}
                  {technicalProjectUrl && (
                    <a
                      href={technicalProjectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors text-sm"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Technical Project</span>
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-500">{year}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.slice(1, 5).map((img, idx) => (
              <div key={idx} className="bg-gray-100 flex items-center justify-center min-h-[350px]">
                <ImageWithFallback
                  src={img}
                  alt={`${title} - View ${idx + 2}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (layout === "full") {
    return (
      <div className="min-h-screen bg-white p-12 md:p-16 lg:p-24 flex items-center">
        <div className="w-full">
          <div className="mb-8">
            <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">{category}</h4>
            <h3 className="text-4xl md:text-6xl mb-2">{title}</h3>
          </div>
          
          {/* Social Links for Full Layout */}
          {(instagramUrl || websiteUrl || technicalProjectUrl) && (
            <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
              <div className="flex gap-3">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-black text-white hover:bg-gray-800 transition-colors text-sm"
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
                    className="flex items-center gap-2 px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Website</span>
                  </a>
                )}
                {technicalProjectUrl && (
                  <a
                    href={technicalProjectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors text-sm"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Technical Project</span>
                  </a>
                )}
              </div>
              <div className="text-left md:text-right text-sm text-gray-500">
                <p>{year}</p>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 bg-gray-100 flex items-center justify-center">
              <ImageWithFallback
                src={images[0]}
                alt={`${title} - Main view`}
                className="w-full h-auto object-contain"
              />
            </div>
            {images.slice(1).map((img, idx) => (
              <div key={idx} className="bg-gray-100 flex items-center justify-center min-h-[400px]">
                <ImageWithFallback
                  src={img}
                  alt={`${title} - View ${idx + 2}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white p-12 md:p-16 lg:p-24 flex items-center`}>
      <div className={`w-full grid md:grid-cols-2 gap-12 ${layout === "right" ? "md:grid-flow-dense" : ""}`}>
        <div className={`flex flex-col justify-center ${layout === "right" ? "md:col-start-2" : ""}`}>
          <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">{category}</h4>
          <h3 className="text-3xl md:text-5xl mb-4">{title}</h3>
          <div className="h-px w-16 bg-black mb-6"></div>
          <p className="text-sm text-gray-500 mb-6">{year}</p>
          
          {/* Social Links for Side Layout */}
          {(instagramUrl || websiteUrl || technicalProjectUrl) && (
            <div className="flex flex-col gap-3 mt-4">
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm w-fit"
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
                  className="flex items-center gap-2 px-4 py-3 border border-black hover:bg-black hover:text-white transition-colors text-sm w-fit"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Website</span>
                </a>
              )}
              {technicalProjectUrl && (
                <a
                  href={technicalProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 border border-black hover:bg-black hover:text-white transition-colors text-sm w-fit"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Technical Project</span>
                </a>
              )}
            </div>
          )}
        </div>
        <div className={`space-y-6 ${layout === "right" ? "md:col-start-1 md:row-start-1" : ""}`}>
          <div className="bg-gray-100 flex items-center justify-center min-h-[400px]">
            <ImageWithFallback
              src={images[0]}
              alt={`${title} - Main view`}
              className="w-full h-full object-contain"
            />
          </div>
          {images.slice(1, 3).map((img, idx) => (
            <div key={idx} className="bg-gray-100 flex items-center justify-center min-h-[300px]">
              <ImageWithFallback
                src={img}
                alt={`${title} - View ${idx + 2}`}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}