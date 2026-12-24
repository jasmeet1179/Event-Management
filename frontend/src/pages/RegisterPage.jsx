import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { useAuthForm } from "../hooks/useAuthForm";
import { registerUser } from "../services/auth.service";
import { validateRegister } from "../utils/validation";

export default function RegisterPage() {
  const { field, serverError, loading, handleSubmit } = useAuthForm({
    initialValues: { name: "", email: "", password: "", role: "user" },
    validate: validateRegister,
    submit: registerUser,
  });

  return (
    <AuthCard
      title="Create account"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-teal-800 underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert>{serverError}</Alert>
        <FormField label="Name" autoComplete="name" {...field("name")} />
        <FormField label="Email" type="email" autoComplete="email" {...field("email")} />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          {...field("password")}
        />
        <FormField label="Role" as="select" {...field("role")}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </FormField>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}