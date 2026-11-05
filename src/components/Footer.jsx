import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative border-t"
      style={{
        borderColor: "rgba(59,130,246,0.1)",
        background: "linear-gradient(to top, #020817, #0a0f1e)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}
              >
                MU
              </div>
              <span className="text-white font-bold text-lg">Muhammad Uzair</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Senior Full Stack Developer & Technical Team Lead specializing in AI-powered solutions and scalable cloud architectures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: "About", id: "about" },
                { label: "Skills", id: "skills" },
                { label: "Experience", id: "experience" },
                { label: "Projects", id: "projects" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="block text-slate-400 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {year} Muhammad Uzair. Built with React & Tailwind CSS.
          </p>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <span>Open to work</span>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
