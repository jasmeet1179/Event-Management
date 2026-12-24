import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { useAuthForm } from "../hooks/useAuthForm";
import { loginUser } from "../services/auth.service";
import { validateLogin } from "../utils/validation";

export default function LoginPage() {
  const { field, serverError, loading, handleSubmit } = useAuthForm({
    initialValues: { email: "", password: "" },
    validate: validateLogin,
    submit: loginUser,
  });

  return (
    <AuthCard
      title="Log in"
      footer={
        <>
          No account yet?{" "}
          <Link to="/register" className="font-medium text-teal-800 underline">
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert>{serverError}</Alert>
        <FormField label="Email" type="email" autoComplete="email" {...field("email")} />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          {...field("password")}
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </AuthCard>
  );
}