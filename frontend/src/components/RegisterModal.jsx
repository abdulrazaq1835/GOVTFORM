 
import { useState } from "react";
import { toast } from "react-toastify";
import api from "../api";

const initial = {
  fullName: "",
  fatherName: "",
  mobile: "",
  email: "",
  businessName: "",
  businessType: "",
  gstNumber: "",
  panNumber: "",
  address: "",
  locality: "",
  city: "",
  district: "",
  state: "",
  pinCode: "",
  registrationPurpose: ""
};

function Field({ label, name, form, errors, onChange, required, ...rest }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <input
        name={name}
        value={form[name]}
        onChange={onChange}
        className={`rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
          errors[name]
            ? "border-red-400 focus:ring-red-200"
            : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
        {...rest}
      />

      {errors[name] && (
        <small className="text-xs text-red-600">
          {errors[name]}
        </small>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mt-5">
      <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-indigo-600">
        {title}
      </h4>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {children}
      </div>
    </div>
  );
}

export default function RegisterModal({ onClose, onSuccess }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // Automatic formatting
  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === "panNumber" || name === "gstNumber") {
      value = value.toUpperCase();
    }

    if (name === "email") {
      value = value.toLowerCase();
    }

    if (name === "mobile") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "pinCode") {
      value = value.replace(/\D/g, "").slice(0, 6);
    }

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    const requiredFields = [
      "fullName",
      "fatherName",
      "mobile",
      "email",
      "address",
      "locality",
      "city",
      "district",
      "state",
      "pinCode",
      "registrationPurpose"
    ];

    requiredFields.forEach((field) => {
      if (!form[field].trim()) {
        newErrors[field] = "This field is required";
      }
    });

    // Name validation
    if (form.fullName.trim() && !/^[\p{L}][\p{L}\s.'-]*$/u.test(form.fullName.trim())) {
      newErrors.fullName = "Please enter a valid full name";
    }

    if (form.fatherName.trim() && !/^[\p{L}][\p{L}\s.'-]*$/u.test(form.fatherName.trim())) {
      newErrors.fatherName = "Please enter a valid father's name";
    }

    // Mobile validation
    if (form.mobile && !/^[6-9]\d{9}$/.test(form.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    // Email validation
    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // PAN validation (optional field)
    if (
      form.panNumber &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.panNumber)
    ) {
      newErrors.panNumber = "Enter a valid PAN number (ABCDE1234F)";
    }

    // GST validation (optional field)
    const gstRegex =
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

    if (form.gstNumber && !gstRegex.test(form.gstNumber)) {
      newErrors.gstNumber = "Enter a valid 15-character GST number";
    }

    // PIN Code validation
    if (form.pinCode && !/^[1-9][0-9]{5}$/.test(form.pinCode)) {
      newErrors.pinCode = "Enter a valid 6-digit PIN code";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please correct the errors in the form");
      return;
    }

    const payload = {};

    Object.entries(form).forEach(([key, value]) => {
      const val = value.trim();

      if (val !== "") {
        payload[key] = val;
      }
    });

    try {
      setSubmitting(true);

      const { data } = await api.post("/registrations", payload);

      setResult(data.data);

      toast.success("Registration submitted successfully!");

      onSuccess?.();

    } catch (err) {
      const data = err.response?.data;

      if (Array.isArray(data?.errors)) {
        const fieldErrors = {};

        data.errors.forEach((er) => {
          if (er.field) {
            fieldErrors[er.field] = er.message;
          }
        });

        setErrors(fieldErrors);

        toast.error("Please correct the errors in the form");

      } else if (err.response) {
        toast.error(data?.message || "Something went wrong. Please try again.");

      } else {
        toast.error("Unable to connect to the server. Please check your backend.");
      }

    } finally {
      setSubmitting(false);
    }
  };

  const fp = {
    form,
    errors,
    onChange: handleChange
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative my-6 w-full max-w-3xl rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-3 text-3xl leading-none text-gray-400 hover:text-gray-600"
        >
          ×
        </button>

        {result ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
              ✓
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Registration Submitted!
            </h2>

            <p className="text-gray-600">
              Name: <b>{result.fullName}</b>
            </p>

            <p className="text-gray-600">
              Application ID:{" "}
              <b className="font-mono">{result.applicationId}</b>
            </p>

            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold capitalize text-yellow-800">
              {result.status}
            </span>

            <button
              onClick={onClose}
              className="mt-3 rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>

            <h2 className="text-2xl font-bold text-gray-900">
              Registration Form
            </h2>

            <Section title="Personal Details">
              <Field
                label="Full Name"
                name="fullName"
                required
                {...fp}
              />

              <Field
                label="Father's Name"
                name="fatherName"
                required
                {...fp}
              />

              <Field
                label="Mobile"
                name="mobile"
                type="tel"
                required
                maxLength={10}
                {...fp}
              />

              <Field
                label="Email"
                name="email"
                type="email"
                required
                {...fp}
              />
            </Section>

            <Section title="Business Details (Optional)">
              <Field
                label="Business Name"
                name="businessName"
                {...fp}
              />

              <Field
                label="Business Type"
                name="businessType"
                {...fp}
              />

              <Field
                label="GST Number"
                name="gstNumber"
                maxLength={15}
                placeholder="22AAAAA0000A1Z5"
                {...fp}
              />

              <Field
                label="PAN Number"
                name="panNumber"
                maxLength={10}
                placeholder="ABCDE1234F"
                {...fp}
              />
            </Section>

            <Section title="Address">
              <Field
                label="Address"
                name="address"
                required
                {...fp}
              />

              <Field
                label="Locality"
                name="locality"
                required
                {...fp}
              />

              <Field
                label="City"
                name="city"
                required
                {...fp}
              />

              <Field
                label="District"
                name="district"
                required
                {...fp}
              />

              <Field
                label="State"
                name="state"
                required
                {...fp}
              />

              <Field
                label="PIN Code"
                name="pinCode"
                type="text"
                inputMode="numeric"
                required
                maxLength={6}
                {...fp}
              />
            </Section>

            <Section title="Purpose">
              <Field
                label="Registration Purpose"
                name="registrationPurpose"
                required
                {...fp}
              />
            </Section>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}
