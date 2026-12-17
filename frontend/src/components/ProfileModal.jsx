
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../api";

const editable = [
  "mobile",
  "email",
  "address",
  "locality",
  "city",
  "district",
  "state",
  "pinCode"
];

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800"
};

function Row({ label, value }) {
  return (
    <div className="flex flex-col border-b border-gray-100 py-2 sm:flex-row sm:gap-4">
      <span className="w-40 shrink-0 text-sm font-semibold text-gray-500">
        {label}
      </span>
      <span className="text-sm text-gray-900">{value || "-"}</span>
    </div>
  );
}

export default function ProfileModal({ onClose, onChanged }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const { data } = await api.get("/registrations/me");

        if (!ignore) {
          setProfile(data.data);
        }
      } catch (err) {
        if (!ignore) {
          if (err.response?.status === 401) {
            setNotFound(true);
          } else {
            toast.error("Failed to load profile");
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, []);

  const startEdit = () => {
    const f = {};

    editable.forEach((k) => {
      f[k] = profile[k] || "";
    });

    setForm(f);
    setErrors({});
    setEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const { data } = await api.patch("/registrations/me", form);

      setProfile(data.data);
      setEditing(false);

      toast.success("Profile updated successfully");

      onChanged();
    } catch (err) {
      const data = err.response?.data;

      if (Array.isArray(data?.errors)) {
        const fe = {};

        data.errors.forEach((er) => {
          if (er.field) {
            fe[er.field] = er.message;
          }
        });

        setErrors(fe);
        toast.error("Please correct the errors in the form");
      } else {
        toast.error(data?.message || "Failed to update profile");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete("/registrations/me");

      toast.success("Profile deleted successfully");

      onChanged();
      onClose();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete profile"
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative my-6 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-3 text-3xl leading-none text-gray-400 hover:text-gray-600"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold text-gray-900">
          My Profile
        </h2>

        {loading && (
          <p className="py-8 text-gray-500">
            Loading...
          </p>
        )}

        {!loading && notFound && (
          <p className="py-8 text-gray-600">
            No profile found in this browser. Please{" "}
            <b>Register</b> first.
          </p>
        )}

        {!loading && profile && !editing && (
          <>
            <div className="mt-4 flex items-center gap-3">
              <span className="font-mono text-sm text-gray-600">
                {profile.applicationId}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  statusStyles[profile.status] ||
                  "bg-gray-100 text-gray-700"
                }`}
              >
                {profile.status}
              </span>
            </div>

            <div className="mt-4">
              <Row label="Full Name" value={profile.fullName} />
              <Row label="Father's Name" value={profile.fatherName} />
              <Row label="Mobile" value={profile.mobile} />
              <Row label="Email" value={profile.email} />
              <Row label="Business Name" value={profile.businessName} />
              <Row label="Business Type" value={profile.businessType} />
              <Row label="GST Number" value={profile.gstNumber} />
              <Row label="PAN Number" value={profile.panNumber} />
              <Row label="Address" value={profile.address} />
              <Row label="Locality" value={profile.locality} />
              <Row label="City" value={profile.city} />
              <Row label="District" value={profile.district} />
              <Row label="State" value={profile.state} />
              <Row label="PIN Code" value={profile.pinCode} />
              <Row label="Purpose" value={profile.registrationPurpose} />
            </div>

            {confirmDelete ? (
              <div className="mt-6 rounded-lg bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-800">
                  Are you sure you want to delete your profile?
                </p>

                <div className="mt-3 flex gap-3">
                  <button
                    onClick={handleDelete}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    Yes, Delete
                  </button>

                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="rounded-lg bg-red-100 px-5 py-2 font-semibold text-red-700 hover:bg-red-200"
                >
                  Delete
                </button>

                <button
                  onClick={startEdit}
                  className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  Edit
                </button>
              </div>
            )}
          </>
        )}

        {!loading && profile && editing && (
          <>
            <p className="mt-2 text-sm text-gray-500">
              Only these details can be edited. Business details are read-only.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {editable.map((name) => (
                <div
                  key={name}
                  className="flex flex-col gap-1"
                >
                  <label className="text-sm font-semibold capitalize text-gray-700">
                    {name === "pinCode" ? "PIN Code" : name}
                  </label>

                  <input
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    className={`rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
                      errors[name]
                        ? "border-red-400 focus:ring-red-200"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
                    }`}
                  />

                  {errors[name] && (
                    <small className="text-xs text-red-600">
                      {errors[name]}
                    </small>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setEditing(false)}
                className="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
