const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
  { label: "Whitepaper", href: "#" },
  { label: "Terms", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-[3px] border-black bg-[#e3ff40]">
      <div className="page-wrap py-12">
        <div className="grid sm:grid-cols-3 gap-8">
          <div className="sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                  <circle
                    cx="7"
                    cy="12"
                    r="4.5"
                    fill="#e3ff40"
                    stroke="#000"
                    strokeWidth="2.5"
                  />

                  <circle
                    cx="17"
                    cy="12"
                    r="4.5"
                    fill="#e3ff40"
                    stroke="#000"
                    strokeWidth="2.5"
                  />

                  <rect x="6" y="9" width="12" height="6" fill="#e3ff40" />

                  <path
                    d="M 6 9 L 18 9"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 6 15 L 18 15"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  <rect
                    x="5.5"
                    y="7"
                    width="3"
                    height="2.5"
                    rx="0.8"
                    fill="#000"
                  />
                  <rect
                    x="5.5"
                    y="14.5"
                    width="3"
                    height="2.5"
                    rx="0.8"
                    fill="#000"
                  />
                  <rect
                    x="15.5"
                    y="7"
                    width="3"
                    height="2.5"
                    rx="0.8"
                    fill="#000"
                  />
                  <rect
                    x="15.5"
                    y="14.5"
                    width="3"
                    height="2.5"
                    rx="0.8"
                    fill="#000"
                  />

                  <path
                    d="M 9.5 10 L 9.5 14"
                    stroke="#000"
                    strokeWidth="1"
                    opacity="0.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 14.5 10 L 14.5 14"
                    stroke="#000"
                    strokeWidth="1"
                    opacity="0.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 12 10.5 L 12 13.5"
                    stroke="#000"
                    strokeWidth="1"
                    opacity="0.15"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="font-heading text-lg uppercase tracking-tight text-black">
                BONKEST
              </span>
            </div>
            <p className="text-sm font-sans font-medium text-black/70 max-w-xs leading-relaxed">
              The most based meme coin on the blockchain. Community owned, zero
              taxes, infinite vibes.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wider mb-4 text-black">
              Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans font-semibold text-sm text-black/70 hover:text-black hover:underline underline-offset-2 transition-all"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wider mb-4 text-black">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.slice(4).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans font-semibold text-sm text-black/70 hover:text-black hover:underline underline-offset-2 transition-all"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t-[3px] border-black flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans font-bold text-black/60 m-0 uppercase tracking-wider">
            &copy; {year} MemeCo. All rights reserved.
          </p>
          <p className="text-xs font-sans font-bold text-black/60 m-0 uppercase tracking-wider">
            Built by the community, for the community
          </p>
        </div>
      </div>
    </footer>
  );
}
