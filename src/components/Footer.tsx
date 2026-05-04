"use client";

const socials = [
  {
    label: "GitHub",
    path: (
      <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.07 3.29 9.37 7.86 10.89.57.1.78-.25.78-.55 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55 4.57-1.52 7.85-5.82 7.85-10.89C23.5 5.74 18.27.5 12 .5z" />
    ),
  },
  {
    label: "X",
    path: (
      <path d="M18.244 2H21l-6.52 7.45L22 22h-6.79l-4.74-6.2L4.97 22H2.21l6.99-7.99L2 2h6.91l4.28 5.66L18.244 2zm-2.38 18.4h1.88L7.24 3.5H5.24l10.62 16.9z" />
    ),
  },
  {
    label: "LinkedIn",
    path: (
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    ),
  },
];

const cols = [
  {
    title: "Product",
    links: ["Features", "Showcase", "Pricing", "Changelog"],
  },
  {
    title: "Resources",
    links: ["Docs", "Examples", "Templates", "Community"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <svg
              fill="currentColor"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="size-9 text-white"
            >
              <path d="M15 85V15h12l18 35 18-35h12v70h-12V35L45 70h-10L17 35v50H15z" />
            </svg>
            <span className="font-semibold tracking-tight">Paper Shaders</span>
          </div>
          <p className="text-white/55 text-sm max-w-xs leading-relaxed">
            Beautiful, GPU-accelerated shaders for the next generation of web
            interfaces.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-white/80"
                  aria-hidden="true"
                >
                  {s.path}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">
              {c.title}
            </div>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between flex-wrap gap-4">
          <div className="text-xs text-white/40">
            © {new Date().getFullYear()} Paper Shaders. Light travels fastest.
          </div>
          <div className="flex items-center gap-5 text-xs text-white/40">
            <a href="#" className="hover:text-white/80">
              Privacy
            </a>
            <a href="#" className="hover:text-white/80">
              Terms
            </a>
            <a href="#" className="hover:text-white/80">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
