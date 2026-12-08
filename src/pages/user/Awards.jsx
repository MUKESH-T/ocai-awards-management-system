import { useEffect, useState } from "react";
import {
  Award,
  User,
  Mail,
  Phone,
  Calendar,
  FileText,
  X,
  Send,
  Globe,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import { Reveal } from "../../components/MotionPrimitives";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function Awards() {
  const { user } = useAuth();
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedAward, setSelectedAward] = useState(null);

  const [formData, setFormData] = useState({
    nominationType: "Someone",
    nomineeName: "",
    email: "",
    mobile: "",
    ageGroup: "18+",
    socialProfileUrl: "",
    biography: "",
    guardianName: "",
    guardianEmail: "",
    guardianMobile: "",
  });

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const isMinor = formData.ageGroup === "8-17";
  const isSelf = formData.nominationType === "Self";

  const openNominationForm = (award) => {
    setSelectedAward(award);
    setFormData({
      nominationType: "Someone",
      nomineeName: "",
      email: "",
      mobile: "",
      ageGroup: "18+",
      socialProfileUrl: "",
      biography: "",
      guardianName: "",
      guardianEmail: "",
      guardianMobile: "",
    });
  };

  const closeNominationForm = () => {
    setSelectedAward(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedAward) return;

    if (isMinor) {
      if (
        !formData.guardianName.trim() ||
        !formData.guardianMobile.trim() ||
        !formData.guardianEmail.trim()
      ) {
        toast.error("Please enter all parent / guardian details.");
        return;
      }
    }

    const payload = {
      awardId: selectedAward._id,
      nominationType: formData.nominationType,
      nomineeName: isSelf ? user?.name || formData.nomineeName : formData.nomineeName,
      email: isSelf ? user?.email || formData.email : formData.email,
      mobile: formData.mobile,
      ageGroup: formData.ageGroup,
      socialProfileUrl: formData.socialProfileUrl,
      biography: formData.biography,
    };

    if (isMinor) {
      payload.guardian = {
        name: formData.guardianName.trim(),
        email: formData.guardianEmail.trim(),
        mobile: formData.guardianMobile.trim(),
      };
    }

    try {
      setSubmitting(true);
      const response = await api.post("/nominations", payload);
      toast.success(
        response.data.message || "Nomination submitted successfully!"
      );
      closeNominationForm();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to submit nomination."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Page Header */}
        <Reveal>
          <div className="mb-10">
            <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
              Nomination Portal
            </p>

            <h1 className="font-display text-3xl font-extrabold text-slate-900">
              Available Awards
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-slate-500">
              Explore active award categories and submit nominations for
              outstanding individuals making a difference.
            </p>
          </div>
        </Reveal>

        {/* Awards */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((s) => (
              <div
                key={s}
                className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6"
              >
                <div className="mb-5 h-14 w-14 rounded-2xl bg-slate-200" />
                <div className="h-6 w-2/3 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-full rounded bg-slate-200" />
                <div className="mt-2 h-4 w-4/5 rounded bg-slate-200" />
                <div className="mt-6 h-11 w-full rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        ) : awards.length === 0 ? (
          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-white py-16 text-center shadow-xs">
              <Award size={45} className="mx-auto mb-4 text-slate-300" />

              <h2 className="font-display text-xl font-bold text-slate-800">
                No Active Awards
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                There are currently no award categories available.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {awards.map((award, index) => {
              const criteriaText = award.eligibilityCriteria || award.criteria;

              return (
                <Reveal key={award._id} delay={(index % 3) * 90}>
                  <div className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 ring-1 ring-blue-600/10 transition-transform duration-300 group-hover:scale-110">
                      <Award size={28} />
                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {award.title}
                    </h2>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {award.description ||
                        "Recognizing outstanding achievements and contributions."}
                    </p>

                    {criteriaText && (
                      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                        <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Eligibility Criteria
                        </p>

                        <p className="text-sm text-slate-700">{criteriaText}</p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => openNominationForm(award)}
                      className="btn-shimmer mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5"
                    >
                      <Send size={16} />
                      Nominate Now
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </main>

      {/* Nomination Modal */}
      {selectedAward && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="animate-modal-pop my-8 w-full max-w-2xl rounded-3xl border border-slate-200 bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Submit Nomination
                </h2>

                <p className="mt-1 text-sm font-medium text-blue-700">
                  {selectedAward.title}
                </p>
              </div>

              <button
                type="button"
                onClick={closeNominationForm}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close nomination form"
              >
                <X size={21} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {/* Nomination Type & Age Group */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Nomination Type *
                  </label>
                  <select
                    name="nominationType"
                    value={formData.nominationType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:bg-white"
                  >
                    <option value="Someone">Nominate Someone Else</option>
                    <option value="Self">Self Nomination</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Age Group *
                  </label>
                  <div className="relative">
                    <Calendar
                      size={17}
                      className="absolute left-3.5 top-3.5 text-slate-400"
                    />
                    <select
                      name="ageGroup"
                      value={formData.ageGroup}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white"
                    >
                      <option value="18+">18+ Years</option>
                      <option value="8-17">8–17 Years (Youth)</option>
                    </select>
                  </div>
                </div>
              </div>

              {!isSelf && (
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Nominee Full Name *
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-3.5 top-3.5 text-slate-400"
                    />

                    <input
                      type="text"
                      name="nomineeName"
                      value={formData.nomineeName}
                      onChange={handleChange}
                      required
                      placeholder="Enter nominee full name"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {!isSelf && (
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Nominee Email *
                    </label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-3.5 top-3.5 text-slate-400"
                      />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Email address"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                      />
                    </div>
                  </div>
                )}

                <div className={isSelf ? "sm:col-span-2" : ""}>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Mobile Number *
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-3.5 top-3.5 text-slate-400"
                    />

                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      required
                      placeholder="Phone number"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Social / Portfolio URL (Optional)
                </label>
                <div className="relative">
                  <Globe
                    size={17}
                    className="absolute left-3.5 top-3.5 text-slate-400"
                  />
                  <input
                    type="url"
                    name="socialProfileUrl"
                    value={formData.socialProfileUrl}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Guardian Details */}
              {isMinor && (
                <div className="space-y-4 rounded-2xl border border-blue-200 bg-blue-50/80 p-5">
                  <h3 className="font-display font-bold text-blue-950">
                    Parent / Legal Guardian Details
                  </h3>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Guardian Name *
                    </label>

                    <input
                      type="text"
                      name="guardianName"
                      value={formData.guardianName}
                      onChange={handleChange}
                      required
                      placeholder="Guardian full name"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                        Guardian Email *
                      </label>

                      <input
                        type="email"
                        name="guardianEmail"
                        value={formData.guardianEmail}
                        onChange={handleChange}
                        required
                        placeholder="Guardian email"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                        Guardian Mobile *
                      </label>

                      <input
                        type="tel"
                        name="guardianMobile"
                        value={formData.guardianMobile}
                        onChange={handleChange}
                        required
                        placeholder="Guardian mobile"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Biography / Reason */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Achievements &amp; Nomination Biography *
                </label>

                <div className="relative">
                  <FileText
                    size={17}
                    className="absolute left-3.5 top-3.5 text-slate-400"
                  />

                  <textarea
                    name="biography"
                    value={formData.biography}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Share achievements, impact, and why this nominee deserves the award..."
                    className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50/60 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeNominationForm}
                  disabled={submitting}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-shimmer flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={16} />
                  {submitting ? "Submitting..." : "Submit Nomination"}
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
