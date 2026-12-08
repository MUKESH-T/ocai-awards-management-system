import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  Menu,
  X,
  LayoutDashboard,
  FileText,
  Users,
  LogOut,
  UserCircle,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { smoothScrollTo } from "./MotionPrimitives";

function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHomePage = location.pathname === "/";
  const useHeroTransparent = isHomePage && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    toast.success("Logged out successfully.");
    navigate("/");
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleSectionLink = (e, id) => {
    closeMobileMenu();
    if (isHomePage) {
      e.preventDefault();
      smoothScrollTo(id, 84, 750);
    } else {
      navigate(`/#${id}`);
    }
  };

  const userLinks = [
    { name: "Dashboard", path: "/user/dashboard", icon: LayoutDashboard },
    { name: "Awards", path: "/user/awards", icon: Award },
    { name: "My Nominations", path: "/user/nominations", icon: FileText },
  ];

  const adminLinks = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Awards", path: "/admin/awards", icon: Award },
    { name: "Nominations", path: "/admin/nominations", icon: FileText },
    { name: "Users", path: "/admin/users", icon: Users },
  ];

  const navigationLinks = isAdmin ? adminLinks : userLinks;

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${useHeroTransparent
        ? "border-b border-white/10 bg-slate-950/75 text-white backdrop-blur-xl"
        : "border-b border-slate-200/80 bg-white/85 text-slate-900 shadow-sm shadow-slate-900/5 backdrop-blur-xl"
        }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 text-white shadow-lg shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Award size={24} />
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-amber-400" />
            </span>
          </div>

          <div>
            <h1
              className={`font-display text-xl font-extrabold tracking-tight transition-colors ${useHeroTransparent ? "text-white" : "text-slate-900"
                }`}
            >
              OCAI{" "}
              <span
                className={
                  useHeroTransparent ? "text-amber-300" : "text-blue-700"
                }
              >
                Awards
              </span>
            </h1>

            <p
              className={`text-[10px] font-semibold uppercase tracking-[2.2px] ${useHeroTransparent ? "text-blue-200/80" : "text-slate-400"
                }`}
            >
              Nomination Portal
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {!isAuthenticated ? (
            <>
              <Link
                to="/"
                className={`relative py-1 text-sm font-medium transition-colors ${location.pathname === "/"
                  ? useHeroTransparent
                    ? "text-white"
                    : "text-blue-700"
                  : useHeroTransparent
                    ? "text-slate-300 hover:text-white"
                    : "text-slate-600 hover:text-blue-700"
                  }`}
              >
                Home
              </Link>

              <a
                href="/#process"
                onClick={(e) => handleSectionLink(e, "process")}
                className={`text-sm font-medium transition-colors ${useHeroTransparent
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-blue-700"
                  }`}
              >
                How It Works
              </a>

              <a
                href="/#awards"
                onClick={(e) => handleSectionLink(e, "awards")}
                className={`text-sm font-medium transition-colors ${useHeroTransparent
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-blue-700"
                  }`}
              >
                Awards
              </a>

              <Link
                to="/login"
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${useHeroTransparent
                  ? "text-slate-100 hover:bg-white/10"
                  : "text-slate-700 hover:bg-slate-100"
                  }`}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/35"
              >
                <Sparkles size={15} />
                Register
              </Link>
            </>
          ) : (
            <>
              {navigationLinks.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${active
                      ? useHeroTransparent
                        ? "bg-white/15 text-white"
                        : "bg-blue-50 text-blue-700 shadow-xs"
                      : useHeroTransparent
                        ? "text-slate-300 hover:bg-white/10 hover:text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-blue-700"
                      }`}
                  >
                    <Icon size={17} />
                    {item.name}
                  </Link>
                );
              })}

              <div
                className={`flex items-center gap-3 border-l pl-5 ${useHeroTransparent ? "border-white/15" : "border-slate-200"
                  }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 ring-2 ring-blue-500/20">
                  <UserCircle size={21} />
                </div>

                <div className="max-w-32">
                  <p
                    className={`truncate text-sm font-semibold ${useHeroTransparent ? "text-white" : "text-slate-800"
                      }`}
                  >
                    {user?.name || "User"}
                  </p>

                  <p
                    className={`text-xs capitalize ${useHeroTransparent ? "text-blue-200/80" : "text-slate-400"
                      }`}
                  >
                    {user?.role || "user"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  className={`rounded-xl p-2 transition-colors ${useHeroTransparent
                    ? "text-slate-300 hover:bg-red-500/20 hover:text-red-300"
                    : "text-slate-500 hover:bg-red-50 hover:text-red-600"
                    }`}
                >
                  <LogOut size={19} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`rounded-xl p-2 transition-colors lg:hidden ${useHeroTransparent
            ? "text-white hover:bg-white/10"
            : "text-slate-700 hover:bg-slate-100"
            }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${mobileMenuOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="border-t border-slate-200 bg-white px-6 py-5 text-slate-800 shadow-lg">
          <div className="flex flex-col gap-3">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Home
                </Link>

                <a
                  href="/#process"
                  onClick={(e) => handleSectionLink(e, "process")}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  How It Works
                </a>

                <a
                  href="/#awards"
                  onClick={(e) => handleSectionLink(e, "awards")}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Awards
                </a>

                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="mt-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <UserCircle size={30} className="text-blue-700" />

                  <div>
                    <p className="font-semibold text-slate-900">
                      {user?.name || "User"}
                    </p>

                    <p className="text-xs capitalize text-slate-500">
                      {user?.role || "user"}
                    </p>
                  </div>
                </div>

                {navigationLinks.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.path;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={closeMobileMenu}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-100"
                        }`}
                    >
                      <Icon size={19} />
                      {item.name}
                    </Link>
                  );
                })}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={19} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
