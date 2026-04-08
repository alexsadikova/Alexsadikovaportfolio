import profileImage from "figma:asset/a1c45635bca5cae5dc4f6244cc488b5103bbb69c.png";

export function AboutSectionAlt() {
  return (
    <div className="bg-white text-black py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left Column - Image */}
          <div className="md:col-span-5">
            <div className="sticky top-16">
              <div className="bg-gray-50 p-8">
                <img
                  src={profileImage}
                  alt="Alexandra Sadikova"
                  className="w-full h-auto"
                />
              </div>
              <div className="mt-6 border-t-2 border-black pt-4">
                <h3 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-2">
                  About Me
                </h3>
                <h2 className="text-3xl md:text-4xl">
                  Alexandra Sadikova
                </h2>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="md:col-span-7 space-y-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed text-lg">
                I'm an interior architect with over 8 years of experience creating sophisticated 
                spaces that seamlessly blend form and function. My approach is rooted in minimalist 
                principles, where every element serves a purpose and contributes to the overall harmony 
                of the space.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                After graduating with honors in Interior Architecture & Design, I've had the privilege 
                of working on high-end residential and commercial projects across North America and Europe. 
                My work focuses on material authenticity, spatial flow, and timeless aesthetics that transcend 
                fleeting trends.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                I believe that exceptional design emerges from collaboration, attention to detail, and 
                a deep understanding of how people interact with their environments. Each project is an 
                opportunity to create something meaningful and enduring.
              </p>
            </div>

            <div className="border-t-2 border-black pt-8 mt-12">
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-6">Expertise</h4>
              <div className="grid grid-cols-2 gap-6">
                {[
                  "Interior Architecture",
                  "Space Planning",
                  "Material Selection",
                  "Custom Furniture",
                  "Lighting Design",
                  "Art Consultation"
                ].map((service, index) => (
                  <div key={index} className="border-l-2 border-black pl-4 text-base">
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
