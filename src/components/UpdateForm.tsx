// src/components/UpdateForm.tsx
import React, { useState, useEffect } from "react";

interface UpdateFormProps {
  onSubmit: (data: { id: number; name: string; email: string }) => void;
  existingData: { id: number; name: string; email: string } | null;
}

const UpdateForm: React.FC<UpdateFormProps> = ({ onSubmit, existingData }) => {
  const [form, setForm] = useState({ id: 0, name: "", email: "" });

  useEffect(() => {
    if (existingData) setForm(existingData);
  }, [existingData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 rounded"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="border p-2 rounded"
        required
      />
      <button
        type="submit"
        className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Update
      </button>
    </form>
  );
};

export default UpdateForm;
