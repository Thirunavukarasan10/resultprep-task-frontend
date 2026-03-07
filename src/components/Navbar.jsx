import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const onLanding = location.pathname === "/";
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">

        {/* LOGO / TITLE */}
        <Link
          to="/"
          className="text-lg font-semibold tracking-tight"
        >
          Task Manager
        </Link>

        {/* RIGHT BUTTONS */}
        <div className="flex items-center gap-4 pr-6">
          {token ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `hidden rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium tracking-wide hover:border-black hover:text-black sm:inline-flex ${
                    isActive ? "border-black text-black" : "text-neutral-700"
                  }`
                }
              >
                Dashboard
              </NavLink>

              <button
                onClick={handleLogout}
                className="inline-flex rounded-full border border-black bg-black px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-white hover:text-black"
              >
                Logout
              </button>
            </>
          ) : (
            <>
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
                to="/register"
                className={({ isActive }) =>
                  `inline-flex rounded-full border border-black bg-black px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-white hover:text-black ${
                    isActive ? "bg-white text-black" : ""
                  }`
                }
              >
                Sign Up
              </NavLink>
            </>
          )}
        </div>

      </div>
    </header>
  );
}