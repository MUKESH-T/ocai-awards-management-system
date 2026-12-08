import { useEffect, useState } from "react";
import {
  Users,
  Search,
  Eye,
  X,
  Mail,
  Calendar,
  FileText,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal, AnimatedCounter } from "../../components/MotionPrimitives";
import api from "../../services/api";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const limit = 10;

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/users", {
        params: { page, limit, search: search.trim() },
      });

      const data = response.data.data;

      if (Array.isArray(data)) {
        setUsers(data);
      } else if (Array.isArray(data?.users)) {
        setUsers(data.users);
      } else {
        setUsers([]);
      }

      setPagination(
        response.data.pagination ||
          response.data.meta ||
          data?.pagination ||
          null
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchUsersWithSearch();
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchUsersWithSearch = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/users", {
        params: { page: 1, limit, search: search.trim() },
      });

      const data = response.data.data;

      if (Array.isArray(data)) {
        setUsers(data);
      } else if (Array.isArray(data?.users)) {
        setUsers(data.users);
      } else {
        setUsers([]);
      }

      setPagination(
        response.data.pagination ||
          response.data.meta ||
          data?.pagination ||
          null
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to search users."
      );
    } finally {
      setLoading(false);
    }
  };

  const openUserDetails = (user) => {
    setSelectedUser(user);
  };

  const closeUserDetails = () => {
    setSelectedUser(null);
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
        return <CheckCircle size={14} />;
      case "rejected":
        return <XCircle size={14} />;
      default:
        return <Clock size={14} />;
    }
  };

  const totalPages = pagination?.totalPages || pagination?.pages || 1;
  const currentPage = pagination?.currentPage || pagination?.page || page;
  const selectedUserNominations = selectedUser?.nominations || [];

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
                Manage Users
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                View registered users and their nomination activity.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchUsers}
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

        {/* User Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Reveal delay={0}>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Users on This Page
                  </p>

                  <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                    {loading ? "—" : <AnimatedCounter value={users.length} />}
                  </h2>
                </div>

                <div className="rounded-2xl bg-blue-50 p-3.5 text-blue-700 ring-1 ring-blue-600/15">
                  <Users size={23} />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Total Registered Users
                  </p>

                  <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                    {loading ? (
                      "—"
                    ) : (
                      <AnimatedCounter
                        value={
                          pagination?.total ??
                          pagination?.totalUsers ??
                          users.length
                        }
                      />
                    )}
                  </h2>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-3.5 text-emerald-700 ring-1 ring-emerald-600/15">
                  <Users size={23} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Search */}
        <Reveal delay={120}>
          <div className="mb-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search users by name or email..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>
          </div>
        </Reveal>

        {/* Users Table */}
        <Reveal delay={160}>
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Registered Users
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                User accounts registered in the OCAI Awards system.
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
              </div>
            ) : users.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <Users size={42} className="mx-auto mb-4 text-slate-300" />

                <h3 className="font-display font-bold text-slate-800">
                  No users found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">User</th>
                      <th className="px-6 py-4 font-semibold">Email</th>
                      <th className="px-6 py-4 font-semibold">Role</th>
                      <th className="px-6 py-4 font-semibold">Registered</th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {users.map((user) => (
                      <tr
                        key={user._id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 font-bold text-blue-700">
                              {user.name?.charAt(0)?.toUpperCase() || "U"}
                            </div>

                            <span className="text-sm font-semibold text-slate-800">
                              {user.name || "—"}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {user.email || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700 ring-1 ring-blue-600/15">
                            {user.role || "user"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {user.createdAt
                            ? new Date(user.createdAt).toLocaleDateString()
                            : "—"}
                        </td>

                        <td className="px-6 py-4 text-center">
                          <button
                            type="button"
                            onClick={() => openUserDetails(user)}
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                          >
                            <Eye size={15} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {!loading && users.length > 0 && (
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

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="animate-modal-pop my-8 w-full max-w-2xl rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  User Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Registered account information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeUserDetails}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close user details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* User Profile */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 font-display text-2xl font-bold text-blue-700">
                  {selectedUser.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {selectedUser.name || "—"}
                  </h3>

                  <p className="mt-0.5 text-sm capitalize text-slate-500">
                    {selectedUser.role || "user"}
                  </p>
                </div>
              </div>

              {/* User Information */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Mail size={15} />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Email
                    </span>
                  </div>

                  <p className="mt-1.5 break-all text-sm font-semibold text-slate-900">
                    {selectedUser.email || "—"}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Calendar size={15} />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Registered Date
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-semibold text-slate-900">
                    {selectedUser.createdAt
                      ? new Date(selectedUser.createdAt).toLocaleDateString()
                      : "—"}
                  </p>
                </div>
              </div>

              {/* User Nominations */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display font-bold text-slate-900">
                    User Nominations
                  </h3>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/15">
                    {selectedUserNominations.length} Nominations
                  </span>
                </div>

                {selectedUserNominations.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 py-8 text-center">
                    <FileText
                      size={30}
                      className="mx-auto mb-2 text-slate-300"
                    />

                    <p className="text-sm text-slate-500">
                      No nominations available for this user.
                    </p>
                  </div>
                ) : (
                  <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                    {selectedUserNominations.map((nomination) => (
                      <div
                        key={nomination._id}
                        className="rounded-2xl border border-slate-200/80 p-4"
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                          <div>
                            <p className="font-semibold text-slate-900">
                              {nomination.awardId?.title ||
                                nomination.award?.title ||
                                nomination.awardTitle ||
                                "Award"}
                            </p>

                            <p className="mt-1 text-xs font-semibold text-blue-700">
                              {nomination.nominationId || "—"}
                            </p>

                            <p className="mt-1 text-sm text-slate-600">
                              Nominee: {nomination.nomineeName || "—"}
                            </p>
                          </div>

                          <span
                            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(nomination.status)}`}
                          >
                            {getStatusIcon(nomination.status)}
                            {nomination.status || "Pending"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;
