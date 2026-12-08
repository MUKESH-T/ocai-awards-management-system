import { useEffect, useState } from "react";
import {
  Award,
  Plus,
  Search,
  Edit,
  X,
  Save,
  RefreshCw,
  Power,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal, AnimatedCounter } from "../../components/MotionPrimitives";
import api from "../../services/api";

const initialForm = {
  title: "",
  description: "",
  eligibilityCriteria: "",
  isActive: true,
};

function Awards() {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingAward, setEditingAward] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const fetchAwards = async () => {
    try {
      setLoading(true);
      const response = await api.get("/awards");
      setAwards(response.data.data || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load awards."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAwards();
  }, []);

  const openCreateForm = () => {
    setEditingAward(null);
    setFormData(initialForm);
    setShowForm(true);
  };

  const openEditForm = (award) => {
    setEditingAward(award);
    setFormData({
      title: award.title || "",
      description: award.description || "",
      eligibilityCriteria:
        award.eligibilityCriteria || award.criteria || "",
      isActive: award.isActive ?? true,
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingAward(null);
    setFormData(initialForm);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        title: formData.title,
        description: formData.description,
        eligibilityCriteria: formData.eligibilityCriteria,
        isActive: formData.isActive,
      };

      if (editingAward) {
        await api.patch(`/admin/awards/${editingAward._id}`, payload);
        toast.success("Award updated successfully.");
      } else {
        await api.post("/admin/awards", payload);
        toast.success("Award created successfully.");
      }

      closeForm();
      fetchAwards();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to save award."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (award) => {
    try {
      await api.patch(`/admin/awards/${award._id}`, {
        isActive: !award.isActive,
      });

      toast.success(
        award.isActive
          ? "Award deactivated successfully."
          : "Award activated successfully."
      );

      fetchAwards();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update award status."
      );
    }
  };

  const filteredAwards = awards.filter((award) =>
    award.title?.toLowerCase().includes(search.toLowerCase())
  );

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
                Manage Awards
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Create and manage award categories for nominations.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="btn-shimmer flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5"
            >
              <Plus size={18} />
              Create Award
            </button>
          </div>
        </Reveal>

        {/* Summary */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Reveal delay={0}>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-medium text-slate-500">Total Awards</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                {loading ? "—" : <AnimatedCounter value={awards.length} />}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-medium text-slate-500">Active Awards</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-emerald-600">
                {loading ? (
                  "—"
                ) : (
                  <AnimatedCounter
                    value={awards.filter((award) => award.isActive).length}
                  />
                )}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-medium text-slate-500">
                Inactive Awards
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-rose-600">
                {loading ? (
                  "—"
                ) : (
                  <AnimatedCounter
                    value={awards.filter((award) => !award.isActive).length}
                  />
                )}
              </h2>
            </div>
          </Reveal>
        </div>

        {/* Search */}
        <Reveal delay={120}>
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search award categories..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <button
              type="button"
              onClick={fetchAwards}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </Reveal>

        {/* Awards List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
          </div>
        ) : filteredAwards.length === 0 ? (
          <Reveal>
            <div className="rounded-3xl border border-slate-200/80 bg-white py-16 text-center shadow-xs">
              <Award size={42} className="mx-auto mb-4 text-slate-300" />

              <h3 className="font-display font-bold text-slate-800">
                No awards found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Create an award category or change your search.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAwards.map((award, idx) => {
              const criteriaText = award.eligibilityCriteria || award.criteria;

              return (
                <Reveal key={award._id} delay={(idx % 3) * 80}>
                  <div className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-600/15">
                        <Award size={24} />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          award.isActive
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20"
                            : "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20"
                        }`}
                      >
                        {award.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-slate-900">
                      {award.title}
                    </h2>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                      {award.description || "No description provided."}
                    </p>

                    {criteriaText && (
                      <div className="mt-4 rounded-2xl bg-slate-50 p-3.5">
                        <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Eligibility Criteria
                        </p>

                        <p className="text-sm text-slate-700">{criteriaText}</p>
                      </div>
                    )}

                    <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => openEditForm(award)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Edit size={16} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleStatus(award)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                          award.isActive
                            ? "bg-rose-50 text-rose-600 hover:bg-rose-100"
                            : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        }`}
                      >
                        <Power size={16} />
                        {award.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </main>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="animate-modal-pop my-8 w-full max-w-xl rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {editingAward ? "Edit Award" : "Create Award"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the award category information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={submitting}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Award Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter award title"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder="Describe this award category"
                  className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Eligibility Criteria *
                </label>

                <textarea
                  name="eligibilityCriteria"
                  value={formData.eligibilityCriteria}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder="Enter eligibility criteria"
                  className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {editingAward && (
                <label className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleChange}
                    className="h-4 w-4 accent-blue-700"
                  />

                  <span className="text-sm font-semibold text-slate-700">
                    Active award category
                  </span>
                </label>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={submitting}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-shimmer flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md disabled:opacity-50"
                >
                  <Save size={16} />
                  {submitting
                    ? "Saving..."
                    : editingAward
                      ? "Update Award"
                      : "Create Award"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Awards;
