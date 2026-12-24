import { useState } from "react";
import { toInputDate } from "../utils/event";
import { validateEvent } from "../utils/validation";
import Alert from "./Alert";
import Button from "./Button";
import FormField from "./FormField";

export default function EventForm({ event, onSave }) {
  const [form, setForm] = useState({
    title: event?.title ?? "",
    description: event?.description ?? "",
    date: event ? toInputDate(event.date) : "",
    location: event?.location ?? "",
    totalSeats: event?.totalSeats ?? "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    error: errors[name],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const newErrors = validateEvent(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await onSave({
        ...form,
        date: new Date(form.date).toISOString(),
        totalSeats: Number(form.totalSeats),
      });
    } catch (err) {
      setServerError(err.message);
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
    >
      <Alert>{serverError}</Alert>
      <FormField label="Title" {...field("title")} />
      <FormField label="Description" as="textarea" rows={4} {...field("description")} />
      <FormField label="Date and time" type="datetime-local" {...field("date")} />
      <FormField label="Location" {...field("location")} />
      <FormField label="Total seats" type="number" min="1" {...field("totalSeats")} />
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save event"}
      </Button>
    </form>
  );
}