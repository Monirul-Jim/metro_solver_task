import { Check, CornerRightUp, Mail, MapPin, Phone } from "lucide-react";
interface FooterLinkProps {
  label: string;
  href: string;
}

const FooterLink: React.FC<FooterLinkProps> = ({ label, href }) => (
  <a
    href={href}
    className="text-sm text-gray-400 hover:text-purple-400 transition-colors py-1 block"
  >
    {label}
  </a>
);
const CURRENCIES = [
  { code: "USD", label: "US Dollar", flag: "🇺🇸", isSelected: false },
  { code: "GBP", label: "British Pound", flag: "🇬🇧", isSelected: true }, // Set as initial selected
  { code: "CAD", label: "Canadian Dollar", flag: "🇨🇦", isSelected: false },
  { code: "AUD", label: "Australian Dollar", flag: "🇦🇺", isSelected: false },
  { code: "NZD", label: "New Zealand Dollar", flag: "🇳🇿", isSelected: false },
  { code: "EUR", label: "Euro", flag: "🇮🇪", isSelected: false },
  { code: "SGD", label: "Singapore Dollar", flag: "🇸🇬", isSelected: false },
];
export default function Footer() {
  return (
    <>
      <div
        className="py-20 px-4 sm:px-8 lg:px-12 xl:px-20 bg-gray-900 overflow-hidden"
        style={{
          background: "#130526", // Deepest dark purple
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* The main newsletter "card" itself */}
          <div
            className="flex flex-col items-center p-10 sm:p-12 lg:p-16 rounded-xl shadow-2xl"
            style={{
              background: "#231346", // Lighter purple for the card
            }}
          >
            {/* Logo at the top of the card */}
            <div className="flex items-center space-x-2 mb-10">
              <CornerRightUp className="w-8 h-8 text-purple-600 rotate-45" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                METRO SOLVER
              </h3>
              <p className="text-sm text-gray-400 font-light hidden sm:block">
                YOUR IT PARTNER
              </p>
            </div>

            {/* Newsletter content (text and form) side-by-side */}
            <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-8">
              {/* Left: Text Content */}
              <div className="text-center lg:text-left flex-shrink-0 lg:w-2/5">
                <h3 className="text-3xl font-bold text-white mb-2">
                  Subscribe to Our Newsletter
                </h3>
                <p className="text-gray-400 text-lg">
                  Join the 25000+ client, in our company
                </p>
              </div>

              {/* Right: Subscription Form - MODIFIED FOR BUTTON INSIDE INPUT FIELD */}
              <form className="w-full lg:w-3/5 max-w-xl lg:max-w-none">
                {/* This div creates the single input-like container for both the text input and button */}
                <div className="relative w-full bg-white rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-purple-600 focus-within:border-purple-600">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    // Input takes up most of the width, but leaves space for the button.
                    // Padding-right (pr-32) is crucial to prevent text overlapping the button.
                    className="w-full px-4 py-3 bg-transparent text-gray-900 placeholder-gray-500 border-none outline-none rounded-lg pr-32"
                  />
                  <button
                    type="submit"
                    // Button is absolutely positioned inside the input container.
                    // It has its own background and rounded shape.
                    className="absolute inset-y-1 right-1 flex items-center justify-center px-6 py-2 rounded-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-300 shadow-md"
                  >
                    <Check className="w-5 h-5 mr-1" />
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-[#150a24] pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Footer Grid (Contact Info & Links) */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12">
            {/* Got Questions? Call Us! */}
            <div className="col-span-2 space-y-4">
              <h3 className="text-3xl font-extrabold text-white leading-snug">
                Got Questions? <br />
                Call Us!
              </h3>
              <div className="space-y-2">
                <div className="flex items-start space-x-2 text-gray-400">
                  <MapPin className="h-5 w-5 flex-shrink-0 mt-1 text-purple-400" />
                  <p className="text-sm">
                    Head office: Metro Solver Limited Grantham Road, London E12
                    5LX, United Kingdom
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-gray-400">
                  <Phone className="h-5 w-5 flex-shrink-0 text-purple-400" />
                  <p className="text-sm">+447956-455446</p>
                </div>
                <div className="flex items-center space-x-2 text-gray-400">
                  <Mail className="h-5 w-5 flex-shrink-0 text-purple-400" />
                  <p className="text-sm">official@metrosolver.com</p>
                </div>
              </div>

              <div className="pt-2 relative group">
                <p className="text-sm text-gray-400 mb-2">Country Currency</p>

                {/* Selected currency display */}
                <div className="flex items-center justify-between w-full max-w-[160px] px-3 py-2 bg-transparent border border-gray-600 rounded-lg text-sm text-gray-200 cursor-pointer group-hover:border-purple-500 transition-colors">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">🇬🇧</span>
                    <span>GBP - British Pound</span>
                  </div>
                  <span className="text-gray-400 group-hover:text-purple-400 transition-colors">
                    ▼
                  </span>
                </div>

                {/* Dropdown menu (hidden until hover) */}
                <div className="absolute left-0 mt-2 w-full max-w-[220px] bg-[#231346] border border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  {CURRENCIES.map((currency) => (
                    <div
                      key={currency.code}
                      className="flex items-center justify-between px-3 py-2 text-gray-200 hover:bg-purple-700/50 cursor-pointer rounded-md transition-colors"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{currency.flag}</span>
                        <span>
                          {currency.code} - {currency.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div className="space-y-3">
              <h5 className="text-lg font-bold text-white">Company</h5>
              <FooterLink label="Home" href="#" />
              <FooterLink label="About us" href="#" />
              <FooterLink label="Our Team" href="#" />
              <FooterLink label="User Profile" href="#" />
              <FooterLink label="White Labeling" href="#" />
            </div>

            {/* About Us Links */}
            <div className="space-y-3">
              <h5 className="text-lg font-bold text-white">About Us</h5>
              <FooterLink label="Our Stories" href="#" />
              <FooterLink label="Career" href="#" />
              <FooterLink label="Send Message" href="#" />
              <FooterLink label="Blog" href="#" />
            </div>

            {/* Support Links */}
            <div className="space-y-3">
              <h5 className="text-lg font-bold text-white">Support</h5>
              <FooterLink label="Help Center" href="#" />
              <FooterLink label="Contact Us" href="#" />
              <FooterLink label="Privacy Policy" href="#" />
              <FooterLink label="Terms and Conditions" href="#" />
              <FooterLink label="Start Earning" href="#" />
            </div>

            {/* Services Links */}
            <div className="space-y-3">
              <h5 className="text-lg font-bold text-white">Services</h5>
              <FooterLink label="Digital Marketing" href="#" />
              <FooterLink label="Creative Writing Solution" href="#" />
              <FooterLink label="Web & Software Development" href="#" />
              <FooterLink label="E-Commerce Solution" href="#" />
              <FooterLink label="Graphic Design" href="#" />
              <FooterLink label="Multimedia & Video Editing" href="#" />
              <FooterLink label="Merchandise" href="#" />
              <FooterLink label="Premium Website" href="#" />
              <FooterLink label="Premium Domains" href="#" />
              <FooterLink label="Special Combo" href="#" />
            </div>
          </div>

          {/* Divider */}
          <hr className="border-purple-900/50 my-6" />

          {/* Future Partners Section */}
          <div className="py-8">
            <p className="text-gray-400 text-sm mb-4">Our Future Partners</p>
            <div className="flex  items-center gap-6">
              {/* Partner Logos - Using stylized placeholders */}
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-3xl font-extrabold text-purple-500">
                  ∞
                </span>
                <p>
                  Meta
                  <br />
                  Business Partner
                </p>
              </div>
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-xl font-extrabold text-blue-500">G</span>
                <p>
                  Google Marketing
                  <br />
                  Sales Partner
                </p>
              </div>
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-xl font-extrabold text-cyan-400">MS</span>
                <p>
                  Microsoft
                  <br />
                  Partner
                </p>
              </div>
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-xl font-extrabold text-orange-500">
                  AWS
                </span>
                <p>
                  AWS
                  <br />
                  Partner
                </p>
              </div>
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-xl font-extrabold text-red-600">G</span>
                <p>
                  Google
                  <br />
                  Partner
                </p>
              </div>
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-xl font-extrabold text-orange-400">
                  A
                </span>
                <p>
                  amazon
                  <br />
                  Partner
                </p>
              </div>
              <div className="flex items-center space-x-1 text-white text-xs font-semibold">
                <span className="text-xl font-extrabold text-cyan-400">T</span>
                <p>
                  TikTok
                  <br />
                  Marketing Partners
                </p>
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="pt-6 pb-4 flex flex-col md:flex-row justify-between items-center border-t border-purple-900/50">
            <p className="text-xs text-gray-500 mb-2 md:mb-0">
              © Metro Solver. All Rights Reserved. 2026
            </p>
            <p className="text-xs text-gray-500">
              Metro Solver Ltd incorporated in England & Wales Registration No.
              16742024
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
