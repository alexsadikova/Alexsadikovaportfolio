import profileImage from "figma:asset/51ffa9cac28298e0f1659f25d8f790e2a943a1c6.png";

export function AboutSection() {
  return (
    <div className="min-h-screen bg-white text-black p-12 md:p-16 lg:p-24 flex items-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <h3 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-8">About Me</h3>
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
            Alexandra Sadikova
          </h2>
          <div className="h-px w-24 bg-black mb-8"></div>
          
          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed">Coming from a background in video creative production and project management, I transitioned into interior architecture, combining creative vision with strong operational skills. This foundation shaped the way I approach design: with sensitivity to aesthetics and a clear structure of how ideas move from concept to reality.</p>
            <p className="text-gray-600 leading-relaxed">
              Over the past three years, I have had the privilege of working on residential and commercial projects across Europe. My work focuses on material authenticity, spatial flow, and timeless aesthetics, guided by the belief that every element should serve a clear purpose and contribute to the overall idea of the space.
            </p>
            <p className="text-gray-600 leading-relaxed">Beyond creativity and structure, the other key component central to every successful project is collaboration. My experience in production and project management has taught me the importance of staying closely attuned to client needs, anticipating expectations, and building trust through transparency and clear communication. When the process feels aligned and open, the result feels authentic and satisfying for both architect and client.</p>
          </div>

          <div className="pt-8 mt-8 border-t border-gray-200">
            <h4 className="text-xs tracking-[0.3em] uppercase mb-4 text-gray-500">Expertise</h4>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
              <div>Concept Development</div>
              <div>Moodboard Creation</div>
              <div>Space Planning</div>
              <div>Material Selection</div>
              <div>Furniture Selection</div>
              <div>Project Coordination</div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100">
            <img
              src={profileImage}
              alt="Alexandra Sadikova"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}