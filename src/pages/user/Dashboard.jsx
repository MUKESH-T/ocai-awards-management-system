import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  ArrowRight,
  Plus,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal, AnimatedCounter } from "../../components/MotionPrimitives";
import api from "../../services/api";

function Dashboard() {
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNominations = async () => {
    try {
      setLoading(true);
      const response = await api.get("/nominations/me");
      setNominations(response.data.data || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load nominations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNominations();
  }, []);

  const total = nominations.length;
  const pending = nominations.filter(
    (item) => item.status?.toLowerCase() === "pending"
  ).length;
  const accepted = nominations.filter(
    (item) => item.status?.toLowerCase() === "accepted"
  ).length;
  const rejected = nominations.filter(
    (item) => item.status?.toLowerCase() === "rejected"
  ).length;

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
      case "rejected":
        return "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20";
      default:
        return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return <CheckCircle size={15} />;
      case "rejected":
        return <XCircle size={15} />;
      default:
        return <Clock size={15} />;
    }
  };

  const stats = [
    {
      title: "Total Nominations",
      value: total,
      icon: <FileText size={22} />,
      color: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/15",
    },
    {
      title: "Pending",
      value: pending,
      icon: <Clock size={22} />,
      color: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/15",
    },
    {
      title: "Accepted",
      value: accepted,
      icon: <CheckCircle size={22} />,
      color: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: <XCircle size={22} />,
      color: "bg-rose-50 text-rose-700 ring-1 ring-rose-600/15",
    },
  ];

  const recentNominations = [...nominations]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
                User Dashboard
              </p>

              <h1 className="font-display text-3xl font-extrabold text-slate-900">
                Welcome Back
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Track your award nominations and monitor review progress.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={fetchNominations}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-100 disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>

              <Link
                to="/user/awards"
                className="btn-shimmer flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5"
              >
                <Plus size={18} />
                New Nomination
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Statistics */}
        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Reveal key={stat.title} delay={idx * 80}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                      {loading ? "—" : <AnimatedCounter value={stat.value} />}
                    </h2>
                  </div>

                  <div className={`rounded-2xl p-3.5 ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Recent Nominations */}
        <Reveal delay={140}>
          <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Recent Nominations
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your latest award nomination activity.
                </p>
              </div>

              <Link
                to="/user/nominations"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:gap-2.5 hover:text-blue-900"
              >
                View All
                <ArrowRight size={16} />
              </Link>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
              </div>
            ) : recentNominations.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Award size={30} />
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900">
                  No nominations yet
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Explore the available awards and submit your first nomination.
                </p>

                <Link
                  to="/user/awards"
                  className="btn-shimmer mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md"
                >
                  Explore Awards
                  <ArrowRight size={17} />
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Nomination ID</th>
                      <th className="px-6 py-4 font-semibold">Award Category</th>
                      <th className="px-6 py-4 font-semibold">Nominee</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {recentNominations.map((item) => (
                      <tr
                        key={item._id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-4 text-sm font-bold text-blue-700">
                          {item.nominationId || "—"}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                          {item.awardId?.title ||
                            item.award?.title ||
                            item.awardTitle ||
                            "—"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-700">
                          {item.nomineeName || "—"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleDateString()
                            : "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(item.status)}`}
                          >
                            {getStatusIcon(item.status)}
                            {item.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </Reveal>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal delay={180}>
            <Link
              to="/user/awards"
              className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-blue-50 p-3.5 text-blue-700 ring-1 ring-blue-600/15">
                  <Award size={24} />
                </div>

                <div>
                  <h3 className="font-display font-bold text-slate-900">
                    Explore Awards
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Discover available award categories.
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700"
              />
            </Link>
          </Reveal>

          <Reveal delay={240}>
            <Link
              to="/user/nominations"
              className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-emerald-50 p-3.5 text-emerald-700 ring-1 ring-emerald-600/15">
                  <FileText size={24} />
                </div>

                <div>
                  <h3 className="font-display font-bold text-slate-900">
                    My Nominations
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    View and track all your submissions.
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
              />
            </Link>
          </Reveal>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
