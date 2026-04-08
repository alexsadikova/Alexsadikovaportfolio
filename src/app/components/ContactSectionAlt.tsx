import { Mail, Phone, MapPin, Instagram } from "lucide-react";

export function ContactSectionAlt() {
  return (
    <div className="bg-white text-black py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <div className="border-4 border-black p-12 md:p-16">
          <div className="text-center mb-16">
            <h3 className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">
              Let's Collaborate
            </h3>
            <h2 className="text-5xl md:text-7xl mb-6">
              Get in Touch
            </h2>
            <div className="h-px w-32 bg-black mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div className="border-l-2 border-black pl-6">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5" />
                <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500">Email</h4>
              </div>
              <p className="text-lg">a.sadikova@<br />architecture.com</p>
            </div>
            
            <div className="border-l-2 border-black pl-6">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="w-5 h-5" />
                <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500">Phone</h4>
              </div>
              <p className="text-lg">+1 (555)<br />123-4567</p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-5 h-5" />
                <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500">Location</h4>
              </div>
              <p className="text-lg">
                New York, NY<br />
                United States
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <div className="flex items-center gap-3 mb-3">
                <Instagram className="w-5 h-5" />
                <h4 className="text-xs tracking-[0.3em] uppercase text-gray-500">Social</h4>
              </div>
              <div className="space-y-2 text-lg">
                <p>Instagram</p>
                <p>Pinterest</p>
                <p>LinkedIn</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t-2 border-black text-center text-xs text-gray-500">
            <p>© 2026 Alexandra Sadikova. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
