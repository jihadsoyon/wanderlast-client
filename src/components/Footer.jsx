import Link from 'next/link';
import { FaXTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { IoArrowForward, IoLocationOutline, IoCallOutline, IoMailOutline } from 'react-icons/io5';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'My Bookings', href: '/bookings' },
  { label: 'My Profile', href: '/profile' },
];

const supportLinks = [
  { label: 'Help Center', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Privacy Policy', href: '#' },
];

const socials = [
  { icon: FaXTwitter, label: 'X', href: '#' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { icon: FaInstagram, label: 'Instagram', href: '#' },
];

const columnTitle = 'mb-5 text-xs font-black uppercase tracking-[0.3em] text-[#15A1BF]';
const linkClass =
  'group inline-flex items-center gap-2 text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white';

const FooterLinks = ({ title, items }) => (
  <div>
    <h3 className={columnTitle}>{title}</h3>
    <ul className="space-y-3">
      {items.map(({ label, href }) => (
        <li key={label}>
          <Link href={href} className={linkClass}>
            <span className="h-px w-0 bg-[#15A1BF] transition-all duration-300 group-hover:w-3" />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#06181D] to-black px-6 pb-8 pt-20 text-gray-400 md:px-16">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Brand + newsletter */}
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <h1 className="bg-gradient-to-r from-white via-white to-[#15A1BF] bg-clip-text text-6xl font-black tracking-tight text-transparent md:text-7xl">
              Wanderlust
            </h1>
            <p className="mt-4 max-w-md leading-relaxed">
              Your gateway to extraordinary travel experiences around the world.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className={columnTitle}>Newsletter</h3>
            <p className="mb-5 text-sm">Subscribe for exclusive travel deals and inspiration.</p>
            <form className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 p-1.5 pl-5 transition focus-within:border-[#15A1BF] focus-within:ring-4 focus-within:ring-cyan-900/40">
              <IoMailOutline className="shrink-0 text-lg text-gray-500" />
              <input
                type="email"
                placeholder="Enter email"
                className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] text-white shadow-lg shadow-cyan-900/50 transition hover:scale-105"
              >
                <IoArrowForward />
              </button>
            </form>
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 sm:grid-cols-2 md:grid-cols-3">
          <FooterLinks title="Quick Links" items={quickLinks} />
          <FooterLinks title="Support" items={supportLinks} />

          <div>
            <h3 className={columnTitle}>Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#15A1BF]">
                  <IoCallOutline />
                </span>
                786 901 1622
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#15A1BF]">
                  <IoMailOutline />
                </span>
                info@wanderland.com
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-[#15A1BF]">
                  <IoLocationOutline />
                </span>
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm">© 2026 Wanderlust. All rights reserved.</p>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-gray-300 transition duration-300 hover:-translate-y-1 hover:border-[#15A1BF] hover:bg-[#15A1BF] hover:text-white"
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;