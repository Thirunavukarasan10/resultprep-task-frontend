import { Link, NavLink, useLocation } from "react-router-dom";

const navLinkBase =
  "text-sm tracking-wide uppercase transition-colors duration-200";

export default function Navbar() {
  const location = useLocation();
  const onLanding = location.pathname === "/";

  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black text-xs font-bold">
            TF
          </span>
          <span>TaskFlow</span>
        </Link>

        <nav className="hidden items-center gap-8 text-xs font-medium text-neutral-600 sm:flex">
          <a href="#features" className={navLinkBase}>
            Features
          </a>
          <a href="#about" className={navLinkBase}>
            About
          </a>
          <a href="#pricing" className={navLinkBase}>
            Pricing
          </a>
          <a href="#contact" className={navLinkBase}>
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `hidden rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium tracking-wide hover:border-black hover:text-black sm:inline-flex ${
                isActive ? "border-black text-black" : "text-neutral-700"
              }`
            }
          >
            Login
          </NavLink>
          <NavLink
            to={onLanding ? "/register" : "/register"}
            className={({ isActive }) =>
              `inline-flex rounded-full border border-black bg-black px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-white hover:text-black ${
                isActive ? "bg-white text-black" : ""
              }`
            }
          >
            Sign Up
          </NavLink>
        </div>
      </div>
    </header>
  );
}

