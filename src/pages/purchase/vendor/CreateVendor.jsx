import React, { useState } from "react";
import useVendorActions from "./hooks/useVendorActions";

const CreateVendor = () => {
  const { addVendor, loading, error } = useVendorActions();
  const [form, setForm] = useState({
    company: "",
    official_email: "",
    official_phone: "",
    status: "ACTIVE",
  });
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    try {
      const created = await addVendor(form);
      setSuccessMsg(`Vendor "${created.company}" created successfully!`);
      setForm({ company: "", official_email: "", official_phone: "", status: "ACTIVE" });
    } catch (err) {
      console.error("Submission error:", err);
    }
  };

  return (
    <div className="p-4 border rounded shadow-md w-[400px]">
      <h2 className="text-lg font-semibold mb-4">Create Vendor</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Company Name</label>
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm">Email</label>
          <input
            type="email"
            name="official_email"
            value={form.official_email}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block text-sm">Phone</label>
          <input
            type="text"
            name="official_phone"
            value={form.official_phone}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block text-sm">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Vendor"}
        </button>
      </form>

      {error && <p className="text-red-600 mt-2">Error: {error.message}</p>}
      {successMsg && <p className="text-green-600 mt-2">{successMsg}</p>}
    </div>
  );
};

export default CreateVendor;
