import { Linkedin, Link as LinkIcon } from "lucide-react";

export function ContactSection() {
  return (
    <div className="bg-black text-white p-12 md:p-16 lg:p-24">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-8">
              Let's Collaborate
            </h3>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              Get in Touch
            </h2>
            <div className="h-px w-24 bg-white mb-8"></div>
            <p className="text-gray-300 leading-relaxed">
              I'm open to new collaborations, partnerships, and opportunities within design studios. 
              Let's connect to discuss your next project or potential roles.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Email</h4>
              <a href="mailto:sasha.sadikova@gmail.com" className="text-lg hover:underline">sasha.sadikova@gmail.com</a>
            </div>
            
            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Phone</h4>
              <a href="https://wa.me/491775716558" target="_blank" rel="noopener noreferrer" className="text-lg hover:underline">+49 (177) 571-6558</a>
            </div>

            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Location</h4>
              <p className="text-lg leading-relaxed">
                Berlin, Germany
              </p>
            </div>

            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Social</h4>
              <div className="space-y-2 text-lg">
                <a 
                  href="https://www.linkedin.com/in/alexandra-sadikova" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-fit hover:text-gray-300 transition-colors"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://ru.pinterest.com/amabananamama/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-fit hover:text-gray-300 transition-colors"
                >
                  Pinterest
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">More Work</h4>
              <div className="space-y-2 text-lg">
                <a
                  href="https://drive.google.com/drive/folders/1jkaP84pHXSagUUg_9W_UGS5NWs7XNPoA?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-fit hover:text-gray-300 transition-colors"
                >
                  See more projects
                </a>
                <a
                  href="https://heyzine.com/flip-book/aefa90a1a1.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-fit hover:text-gray-300 transition-colors"
                >
                  Student Projects Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-gray-800 flex justify-between text-xs text-gray-500">
          <p>© 2026 Alexandra Sadikova. All rights reserved.</p>
          <p>Portfolio for Collaboration</p>
        </div>
      </div>
    </div>
  );
}