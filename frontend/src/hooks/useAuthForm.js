import { useState } from "react";
import { useAuth } from "./useAuth";

export const useAuthForm = ({ initialValues, validate, submit }) => {
  const { login } = useAuth();
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      login(await submit(form));
    } catch (err) {
      setServerError(err.message);
      setLoading(false);
    }
  };

  const field = (name) => ({
    name,
    value: form[name],
    onChange: handleChange,
    error: errors[name],
  });

  return { field, serverError, loading, handleSubmit };
};