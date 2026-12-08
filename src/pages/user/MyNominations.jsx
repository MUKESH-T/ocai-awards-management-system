import { useEffect, useMemo, useState } from "react";
import {
  Search,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Award,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal, AnimatedCounter } from "../../components/MotionPrimitives";
import api from "../../services/api";

function MyNominations() {
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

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

  const filteredNominations = useMemo(() => {
    return nominations.filter((item) => {
      const awardTitle =
        item.awardId?.title || item.award?.title || item.awardTitle || "";
      const nomineeName = item.nomineeName || "";
      const nominationId = item.nominationId || "";
      const searchText = search.toLowerCase();

      const matchesSearch =
        awardTitle.toLowerCase().includes(searchText) ||
        nomineeName.toLowerCase().includes(searchText) ||
        nominationId.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        item.status?.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [nominations, search, statusFilter]);

  const stats = [
    {
      title: "Total",
      value: nominations.length,
      icon: <FileText size={20} />,
      color: "bg-blue-50 text-blue-700 ring-1 ring-blue-600/15",
    },
    {
      title: "Pending",
      value: nominations.filter(
        (item) => item.status?.toLowerCase() === "pending"
      ).length,
      icon: <Clock size={20} />,
      color: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/15",
    },
    {
      title: "Accepted",
      value: nominations.filter(
        (item) => item.status?.toLowerCase() === "accepted"
      ).length,
      icon: <CheckCircle size={20} />,
      color: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15",
    },
    {
      title: "Rejected",
      value: nominations.filter(
        (item) => item.status?.toLowerCase() === "rejected"
      ).length,
      icon: <XCircle size={20} />,
      color: "bg-rose-50 text-rose-700 ring-1 ring-rose-600/15",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
                Nomination Management
              </p>

              <h1 className="font-display text-3xl font-extrabold text-slate-900">
                My Nominations
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                View your submissions and track their approval status.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchNominations}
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
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Reveal key={stat.title} delay={idx * 70}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                      {loading ? "—" : <AnimatedCounter value={stat.value} />}
                    </p>
                  </div>

                  <div className={`rounded-2xl p-3 ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Search and Filter */}
        <Reveal delay={120}>
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by nomination ID, award or nominee..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-600"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </Reveal>

        {/* Nomination List */}
        <Reveal delay={160}>
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Submitted Nominations
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {loading
                  ? "Loading nominations..."
                  : `${filteredNominations.length} nomination(s) found`}
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
              </div>
            ) : filteredNominations.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <Award size={42} className="mx-auto mb-4 text-slate-300" />

                <h3 className="font-display text-lg font-bold text-slate-800">
                  No nominations found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {nominations.length === 0
                    ? "You have not submitted any nominations yet."
                    : "Try changing your search or status filter."}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredNominations.map((item) => {
                  const reasonText = item.biography || item.reason;
                  const adminNotes = item.adminRemarks || item.remarks;

                  return (
                    <div
                      key={item._id}
                      className="p-6 transition hover:bg-slate-50/80"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                        {/* Nomination Details */}
                        <div className="flex gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-600/15">
                            <Award size={24} />
                          </div>

                          <div>
                            <h3 className="font-display text-lg font-bold text-slate-900">
                              {item.awardId?.title ||
                                item.award?.title ||
                                item.awardTitle ||
                                "Award Category"}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                              Nomination ID:{" "}
                              <span className="font-bold text-blue-700">
                                {item.nominationId || "—"}
                              </span>
                            </p>

                            <div className="mt-3 space-y-1 text-sm text-slate-600">
                              <p>
                                <span className="font-semibold text-slate-800">
                                  Nominee:
                                </span>{" "}
                                {item.nomineeName || "—"}
                              </p>

                              <p>
                                <span className="font-semibold text-slate-800">
                                  Submitted:
                                </span>{" "}
                                {item.createdAt
                                  ? new Date(
                                      item.createdAt
                                    ).toLocaleDateString()
                                  : "—"}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Status */}
                        <div>
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold capitalize ${getStatusStyle(item.status)}`}
                          >
                            {getStatusIcon(item.status)}
                            {item.status || "Pending"}
                          </span>
                        </div>
                      </div>

                      {/* Reason */}
                      {reasonText && (
                        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Nomination Biography
                          </p>

                          <p className="text-sm leading-relaxed text-slate-700">
                            {reasonText}
                          </p>
                        </div>
                      )}

                      {/* Admin Remarks */}
                      {adminNotes && (
                        <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
                          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                            Admin Remarks
                          </p>

                          <p className="text-sm leading-relaxed text-blue-950">
                            {adminNotes}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>
      </main>
    </div>
  );
}

export default MyNominations;
