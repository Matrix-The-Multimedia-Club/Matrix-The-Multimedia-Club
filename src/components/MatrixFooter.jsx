
import {
  InstagramIcon,
  JoinClubIcon,
  LinkedInIcon,
} from './MatrixArtwork';

export default function MatrixFooter({ className = '' }) {
  const socialLinks = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/matrixclub-vitbhopal/home/',
      Icon: LinkedInIcon,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/matrixclub_vitb',
      Icon: InstagramIcon,
    },
    {
      id: 'join',
      label: 'Join Club',
      href: 'https://www.whatsapp.com/channel/0029VbDCPhzEquiKUnwWFP36',
      Icon: JoinClubIcon,
    },
  ];

  return (
    <footer
      aria-label="The Matrix Club Footer"
      className={`w-full rounded-[14px] border-[1.8px] border-[#d6a366] shadow-[0_20px_50px_rgba(0,0,0,0.52)] ${className}`}
    >
      {/* Main Footer Surface */}
      <div className="matrix-footer-surface relative px-6 py-7 sm:px-9 md:px-10 lg:px-8">

        {/* Subtle Noise Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Brand + Social Links */}
        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Logo + Brand Name */}
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">

            {/* Circular Logo */}
            <div className="shrink-0 rounded-full border-[2px] border-[#d6a366] p-[3px] shadow-[0_0_14px_rgba(214,163,102,0.3)]">
              <img
                src="/favicon.ico"
                alt="Matrix Club Logo"
                className="h-[58px] w-[58px] rounded-full object-cover sm:h-[68px] sm:w-[68px]"
              />
            </div>

            {/* Club Name */}
            <h2 className="font-sans text-[26px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.05] tracking-[-0.015em] text-[#e3ad68] matrix-heading-shadow">
              Matrix: The Multimedia Club
            </h2>

          </div>

          {/* Social Links */}
          <nav
            aria-label="Social Media Links"
            className="flex items-center gap-5 sm:gap-6 shrink-0"
          >
            {socialLinks.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="matrix-interactive group flex items-center justify-center rounded-sm text-[#e3ad68] transition-all duration-200 hover:-translate-y-1 hover:text-[#f4c681] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0ae6e]"
              >
                <Icon className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px]" />
              </a>
            ))}
          </nav>

        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="matrix-footer-bar border-t-[1.8px] border-[#d6a366] px-4 py-3 text-center">
        <p className="font-display text-[15px] sm:text-[16px] font-medium tracking-[0.06em] text-[#e8e1d4] matrix-text-shadow">
          ©2027 MATRIX - THE MULTIMEDIA CLUB
        </p>
      </div>
    </footer>
  );
}
