import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Eye,
  X,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal } from "../../components/MotionPrimitives";
import api from "../../services/api";

function Nominations() {
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedNomination, setSelectedNomination] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [updating, setUpdating] = useState(false);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const limit = 10;

  const fetchNominations = async () => {
    try {
      setLoading(true);
      const params = { page, limit };

      if (statusFilter !== "All") {
        params.status = statusFilter;
      }
      if (search.trim()) {
        params.search = search.trim();
      }

      const response = await api.get("/admin/nominations", { params });
      const data = response.data.data;

      if (Array.isArray(data)) {
        setNominations(data);
      } else if (Array.isArray(data?.nominations)) {
        setNominations(data.nominations);
      } else {
        setNominations([]);
      }

      setPagination(
        response.data.pagination ||
          response.data.meta ||
          data?.pagination ||
          null
      );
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
  }, [page, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchNominationsForSearch();
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchNominationsForSearch = async () => {
    try {
      setLoading(true);
      const params = { page: 1, limit };

      if (statusFilter !== "All") {
        params.status = statusFilter;
      }
      if (search.trim()) {
        params.search = search.trim();
      }

      const response = await api.get("/admin/nominations", { params });
      const data = response.data.data;

      if (Array.isArray(data)) {
        setNominations(data);
      } else if (Array.isArray(data?.nominations)) {
        setNominations(data.nominations);
      } else {
        setNominations([]);
      }

      setPagination(
        response.data.pagination ||
          response.data.meta ||
          data?.pagination ||
          null
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to search nominations."
      );
    } finally {
      setLoading(false);
    }
  };

  const openDetails = (nomination) => {
    setSelectedNomination(nomination);
    setRemarks(nomination.adminRemarks || nomination.remarks || "");
  };

  const closeDetails = () => {
    setSelectedNomination(null);
    setRemarks("");
  };

  const updateStatus = async (status) => {
    if (!selectedNomination) return;

    try {
      setUpdating(true);

      await api.patch(
        `/admin/nominations/${selectedNomination._id}/status`,
        {
          status,
          adminRemarks: remarks.trim(),
          remarks: remarks.trim(),
        }
      );

      toast.success(`Nomination ${status.toLowerCase()} successfully.`);
      closeDetails();
      fetchNominations();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update nomination status."
      );
    } finally {
      setUpdating(false);
    }
  };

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

  const totalPages = pagination?.totalPages || pagination?.pages || 1;
  const currentPage = pagination?.currentPage || pagination?.page || page;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
                Administration
              </p>

              <h1 className="font-display text-3xl font-extrabold text-slate-900">
                Manage Nominations
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Review nominations and manage their approval status.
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

        {/* Search and Filter */}
        <Reveal delay={80}>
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
                placeholder="Search nomination ID, nominee or award..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-600"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </Reveal>

        {/* Nominations Table */}
        <Reveal delay={140}>
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Nomination Records
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Review submitted nominations and take action.
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
              </div>
            ) : nominations.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <FileText size={42} className="mx-auto mb-4 text-slate-300" />

                <h3 className="font-display font-bold text-slate-800">
                  No nominations found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or status filter.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Nomination ID</th>
                      <th className="px-6 py-4 font-semibold">Nominee</th>
                      <th className="px-6 py-4 font-semibold">Award</th>
                      <th className="px-6 py-4 font-semibold">Submitted</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {nominations.map((item) => (
                      <tr
                        key={item._id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-4 text-sm font-bold text-blue-700">
                          {item.nominationId || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <p className="text-sm font-semibold text-slate-800">
                            {item.nomineeName || "—"}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-500">
                            {item.email || item.nomineeEmail || ""}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-700">
                          {item.awardId?.title ||
                            item.award?.title ||
                            item.awardTitle ||
                            "—"}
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

                        <td className="px-6 py-4 text-center">
                          <button
                            type="button"
                            onClick={() => openDetails(item)}
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                          >
                            <Eye size={15} />
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {!loading && nominations.length > 0 && (
              <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-500">
                  Page {currentPage} of {totalPages}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPage((previous) => Math.max(1, previous - 1))
                    }
                    disabled={page <= 1 || loading}
                    className="flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPage((previous) =>
                        Math.min(totalPages, previous + 1)
                      )
                    }
                    disabled={page >= totalPages || loading}
                    className="flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </main>

      {/* Review Modal */}
      {selectedNomination && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="animate-modal-pop my-8 w-full max-w-2xl rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Review Nomination
                </h2>

                <p className="mt-1 text-sm font-medium text-blue-700">
                  {selectedNomination.nominationId || "Nomination Details"}
                </p>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                disabled={updating}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close review"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {/* Nominee Information */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Nominee Name
                  </p>
                  <p className="mt-1.5 font-semibold text-slate-900">
                    {selectedNomination.nomineeName || "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Age Group
                  </p>
                  <p className="mt-1.5 font-semibold text-slate-900">
                    {selectedNomination.ageGroup ||
                      selectedNomination.age ||
                      "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <p className="mt-1.5 break-all text-sm font-semibold text-slate-900">
                    {selectedNomination.email ||
                      selectedNomination.nomineeEmail ||
                      "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900">
                    {selectedNomination.mobile ||
                      selectedNomination.nomineePhone ||
                      "—"}
                  </p>
                </div>
              </div>

              {/* Award */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Award Category
                </p>
                <p className="rounded-2xl bg-blue-50 p-4 font-semibold text-blue-950">
                  {selectedNomination.awardId?.title ||
                    selectedNomination.award?.title ||
                    selectedNomination.awardTitle ||
                    "—"}
                </p>
              </div>

              {/* Reason / Biography */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Nomination Biography
                </p>
                <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                  {selectedNomination.biography ||
                    selectedNomination.reason ||
                    "No biography provided."}
                </p>
              </div>

              {/* Guardian Details */}
              {(selectedNomination.ageGroup === "8-17" ||
                (selectedNomination.age >= 8 &&
                  selectedNomination.age <= 17)) && (
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Guardian Details
                  </p>

                  <div className="space-y-1.5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                    <p>
                      <strong>Name:</strong>{" "}
                      {selectedNomination.guardian?.name ||
                        selectedNomination.guardianName ||
                        "—"}
                    </p>
                    <p>
                      <strong>Email:</strong>{" "}
                      {selectedNomination.guardian?.email ||
                        selectedNomination.guardianEmail ||
                        "—"}
                    </p>
                    <p>
                      <strong>Mobile:</strong>{" "}
                      {selectedNomination.guardian?.mobile ||
                        selectedNomination.guardianMobile ||
                        "—"}
                    </p>
                  </div>
                </div>
              )}

              {/* Current Status */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Current Status
                </p>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(selectedNomination.status)}`}
                >
                  {getStatusIcon(selectedNomination.status)}
                  {selectedNomination.status || "Pending"}
                </span>
              </div>

              {/* Admin Remarks */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Admin Remarks
                </label>

                <textarea
                  value={remarks}
                  onChange={(event) => setRemarks(event.target.value)}
                  rows="3"
                  placeholder="Enter remarks for this nomination..."
                  className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeDetails}
                  disabled={updating}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => updateStatus("Rejected")}
                  disabled={updating}
                  className="flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
                >
                  <XCircle size={16} />
                  Reject
                </button>

                <button
                  type="button"
                  onClick={() => updateStatus("Accepted")}
                  disabled={updating}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  <CheckCircle size={16} />
                  Accept
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Nominations;
