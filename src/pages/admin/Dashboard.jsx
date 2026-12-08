import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Award,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal, AnimatedCounter } from "../../components/MotionPrimitives";
import api from "../../services/api";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/dashboard");
      setDashboard(response.data.data || response.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = [
    {
      title: "Total Users",
      value: dashboard?.totalUsers ?? dashboard?.users ?? 0,
      icon: <Users size={22} />,
      color: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/15",
    },
    {
      title: "Total Awards",
      value: dashboard?.totalAwards ?? dashboard?.awards ?? 0,
      icon: <Award size={22} />,
      color: "bg-purple-50 text-purple-700 ring-1 ring-purple-600/15",
    },
    {
      title: "Total Nominations",
      value: dashboard?.totalNominations ?? dashboard?.nominations ?? 0,
      icon: <FileText size={22} />,
      color: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/15",
    },
    {
      title: "Pending",
      value: dashboard?.pendingNominations ?? dashboard?.pending ?? 0,
      icon: <Clock size={22} />,
      color: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/15",
    },
    {
      title: "Accepted",
      value: dashboard?.acceptedNominations ?? dashboard?.accepted ?? 0,
      icon: <CheckCircle size={22} />,
      color: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15",
    },
    {
      title: "Rejected",
      value: dashboard?.rejectedNominations ?? dashboard?.rejected ?? 0,
      icon: <XCircle size={22} />,
      color: "bg-rose-50 text-rose-700 ring-1 ring-rose-600/15",
    },
  ];

  const recentNominations =
    dashboard?.recentNominations || dashboard?.recent || [];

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

  const quickLinks = [
    {
      title: "Manage Awards",
      description: "Create, update and manage award categories.",
      path: "/admin/awards",
      icon: <Award size={23} />,
      color: "bg-purple-50 text-purple-700 ring-1 ring-purple-600/15",
    },
    {
      title: "Manage Nominations",
      description: "Review, accept or reject nominations.",
      path: "/admin/nominations",
      icon: <FileText size={23} />,
      color: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/15",
    },
    {
      title: "Manage Users",
      description: "View registered users and their nominations.",
      path: "/admin/users",
      icon: <Users size={23} />,
      color: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700">
                <ShieldCheck size={16} />
                Administration
              </div>

              <h1 className="font-display text-3xl font-extrabold text-slate-900">
                Admin Dashboard
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Monitor and manage the OCAI Awards nomination system.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchDashboard}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </Reveal>

        {/* Statistics */}
        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, idx) => (
            <Reveal key={stat.title} delay={idx * 70}>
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

        {/* Quick Management Links */}
        <section className="mb-10">
          <Reveal>
            <div className="mb-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Quick Management
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Access the main administration sections.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {quickLinks.map((link, idx) => (
              <Reveal key={link.title} delay={idx * 90}>
                <Link
                  to={link.path}
                  className="group flex h-full items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div>
                    <div
                      className={`mb-4 inline-flex rounded-2xl p-3 ${link.color}`}
                    >
                      {link.icon}
                    </div>

                    <h3 className="font-display font-bold text-slate-900">
                      {link.title}
                    </h3>

                    <p className="mt-1.5 text-sm text-slate-500">
                      {link.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={20}
                    className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Recent Nominations */}
        <Reveal delay={160}>
          <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Recent Nominations
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Latest nomination submissions.
                </p>
              </div>

              <Link
                to="/admin/nominations"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:gap-2.5 hover:text-blue-900"
              >
                View All
                <ArrowRight size={16} />
              </Link>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
              </div>
            ) : recentNominations.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <FileText size={40} className="mx-auto mb-4 text-slate-300" />

                <h3 className="font-display font-bold text-slate-800">
                  No recent nominations
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  New nominations will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Nomination ID</th>
                      <th className="px-6 py-4 font-semibold">Nominee</th>
                      <th className="px-6 py-4 font-semibold">Award</th>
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

                        <td className="px-6 py-4 text-sm font-medium text-slate-800">
                          {item.nomineeName || "—"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {item.awardId?.title ||
                            item.award?.title ||
                            item.awardTitle ||
                            "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(item.status)}`}
                          >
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
      </main>
    </div>
  );
}

export default Dashboard;
