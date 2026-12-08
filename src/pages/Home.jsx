import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  ArrowRight,
  Trophy,
  Users,
  Star,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Clock,
  ChevronDown,
  RefreshCw,
} from "lucide-react";

import Navbar from "../components/Navbar";
import {
  Reveal,
  AnimatedCounter,
  ParallaxLayer,
  smoothScrollTo,
} from "../components/MotionPrimitives";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const PREVIEW_AWARDS = [
  {
    _id: "preview-1",
    title: "Lifetime Social Impact Honor",
    description:
      "Recognizing visionary leaders whose sustained humanitarian and community work has transformed lives across generations.",
    eligibilityCriteria:
      "Open to individuals with 5+ years of measurable community or civic leadership.",
    isPreview: true,
  },
  {
    _id: "preview-2",
    title: "Young Trailblazer Award",
    description:
      "Celebrating emerging changemakers aged 8–25 driving grassroots innovation, sustainability, and inclusive education.",
    eligibilityCriteria:
      "Nominees aged 8–17 require parent or legal guardian details upon submission.",
    isPreview: true,
  },
  {
    _id: "preview-3",
    title: "Innovation & Digital Excellence",
    description:
      "Honoring pioneers building accessible technology, scientific breakthroughs, or creative solutions for public good.",
    eligibilityCriteria:
      "Demonstrated real-world adoption, originality, and ethical impact.",
    isPreview: true,
  },
];

function Home() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAwards = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/awards");
      setAwards(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Backend API is currently unreachable — displaying preview award categories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAwards();
  }, []);

  const displayedAwards = error ? PREVIEW_AWARDS : awards;
  const nominatePath = isAuthenticated
    ? isAdmin
      ? "/admin/awards"
      : "/user/awards"
    : "/login";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-6 pb-24 pt-16 text-white md:pb-32 md:pt-24">
        {/* Animated Mesh & Parallax Orbs */}
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />

        <ParallaxLayer
          speed={0.18}
          className="pointer-events-none absolute -right-24 -top-24"
        >
          <div className="animate-float-slow h-96 w-96 rounded-full bg-blue-600/25 blur-[110px]" />
        </ParallaxLayer>

        <ParallaxLayer
          speed={-0.12}
          className="pointer-events-none absolute -left-28 bottom-0"
        >
          <div className="animate-float-reverse h-96 w-96 rounded-full bg-amber-400/15 blur-[120px]" />
        </ParallaxLayer>

        <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[100px] animate-pulse-glow" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-amber-200 backdrop-blur-md">
                <Sparkles size={15} className="text-amber-300" />
                OCAI Awards 2026 • Nominations Open
              </div>

              <h1
                className="animate-fade-in-up mt-7 font-display text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
                style={{ animationDelay: "90ms" }}
              >
                Recognizing Excellence.
                <span className="animate-gradient-pan mt-2 block bg-gradient-to-r from-blue-300 via-amber-200 to-indigo-300 bg-clip-text text-transparent">
                  Celebrating Impact.
                </span>
              </h1>

              <p
                className="animate-fade-in-up mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
                style={{ animationDelay: "180ms" }}
              >
                Honor extraordinary changemakers, visionary innovators, and
                community pioneers who inspire meaningful progress across
                society.
              </p>

              <div
                className="animate-fade-in-up mt-9 flex flex-wrap items-center gap-4"
                style={{ animationDelay: "270ms" }}
              >
                <button
                  type="button"
                  onClick={() => smoothScrollTo("awards", 84, 750)}
                  className="btn-shimmer inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-amber-400/35"
                >
                  Explore Awards
                  <ArrowRight size={18} />
                </button>

                <Link
                  to={isAuthenticated ? nominatePath : "/register"}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
                >
                  {isAuthenticated ? "Go to Portal" : "Get Started"}
                </Link>
              </div>
            </div>

            {/* Hero Showcase Card */}
            <div
              className="animate-fade-in-up lg:col-span-5"
              style={{ animationDelay: "240ms" }}
            >
              <div className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-7 shadow-2xl backdrop-blur-xl">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/30">
                      <Trophy size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                        2026 Season
                      </p>
                      <h2 className="font-display text-lg font-bold text-white">
                        Official Nomination Portal
                      </h2>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Active
                  </span>
                </div>

                <div className="space-y-3.5">
                  {[
                    {
                      icon: CheckCircle2,
                      title: "Self & Peer Nominations",
                      subtitle: "Nominate yourself or an inspiring leader",
                      tint: "text-blue-300 bg-blue-500/15",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Verified Jury Review",
                      subtitle: "Transparent tracking with real-time status",
                      tint: "text-amber-300 bg-amber-500/15",
                    },
                    {
                      icon: Clock,
                      title: "Youth & Adult Divisions",
                      subtitle: "Dedicated pathways for ages 8–17 and 18+",
                      tint: "text-indigo-300 bg-indigo-500/15",
                    },
                  ].map((feature) => {
                    const FeatureIcon = feature.icon;
                    return (
                      <div
                        key={feature.title}
                        className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                      >
                        <div className={`rounded-xl p-2.5 ${feature.tint}`}>
                          <FeatureIcon size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {feature.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-300">
                            {feature.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Highlight Metrics */}
          <div className="mt-16 grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: Trophy,
                label: "Active Categories",
                value: loading ? 3 : Math.max(displayedAwards.length, 3),
                suffix: "+",
                description: "Curated honors across leadership & innovation",
              },
              {
                icon: Users,
                label: "Nominations Per User",
                value: 2,
                suffix: " Max",
                description: "Submit up to two distinct award categories",
              },
              {
                icon: Star,
                label: "Recognition Standard",
                value: 100,
                suffix: "%",
                description: "Merit-driven evaluation with clear criteria",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={index * 110} distance={24}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/30 hover:bg-white/10">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300 transition-transform duration-300 group-hover:scale-110">
                        <Icon size={22} />
                      </div>
                      <span className="font-display text-3xl font-extrabold text-white">
                        <AnimatedCounter
                          value={item.value}
                          suffix={item.suffix}
                        />
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Scroll cue */}
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => smoothScrollTo("process", 84, 750)}
              className="group flex flex-col items-center gap-1.5 text-xs font-medium tracking-wider text-slate-400 transition-colors hover:text-amber-300"
            >
              <span>SCROLL TO EXPLORE</span>
              <ChevronDown
                size={18}
                className="animate-bounce text-amber-300"
              />
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="process" className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 ring-1 ring-blue-700/15">
              Simple Process
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              From Nomination to Recognition
            </h2>
            <p className="mt-3 text-slate-600">
              Three streamlined steps to put deserving talent in the spotlight.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Choose an Award",
              description:
                "Browse active OCAI Award categories and review eligibility criteria tailored to each honor.",
              accent: "from-blue-600 to-indigo-600",
            },
            {
              step: "02",
              title: "Submit Nomination",
              description:
                "Nominate yourself or an inspiring individual with a clear biography and verified contact details.",
              accent: "from-indigo-600 to-violet-600",
            },
            {
              step: "03",
              title: "Track Live Status",
              description:
                "Follow jury review milestones in real time from your personal dashboard with official remarks.",
              accent: "from-amber-500 to-orange-500",
            },
          ].map((item, idx) => (
            <Reveal key={item.step} delay={idx * 120}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
                <div
                  className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} font-display text-lg font-extrabold text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                >
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>



      {/* Call To Action */}
      <section className="px-6 py-24">
        <Reveal direction="scale">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-8 py-16 text-center text-white shadow-2xl md:px-16">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl animate-float-slow" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl animate-float-reverse" />

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 shadow-lg shadow-amber-500/30">
              <Award size={32} />
            </div>

            <h2 className="relative mt-6 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              Know Someone Deserving of Recognition?
            </h2>

            <p className="relative mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Create your OCAI Awards account and submit a nomination for an
              outstanding individual shaping a brighter future.
            </p>

            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={isAuthenticated ? nominatePath : "/register"}
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-8 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                {isAuthenticated ? "Submit a Nomination" : "Register Now"}
                <ArrowRight size={18} />
              </Link>

              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 px-6 py-12 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5 text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/20 text-amber-300 ring-1 ring-white/10">
              <Award size={20} />
            </div>
            <span className="font-display text-lg font-bold">OCAI Awards</span>
          </div>

          <p className="text-center text-sm text-slate-500">
            © 2026 OCAI Awards. Recognizing Excellence &amp; Social Impact.
          </p>

          <div className="flex gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => smoothScrollTo("awards", 84, 700)}
              className="transition hover:text-white"
            >
              Awards
            </button>
            <Link to="/login" className="transition hover:text-white">
              Login
            </Link>
            <Link to="/register" className="transition hover:text-white">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
