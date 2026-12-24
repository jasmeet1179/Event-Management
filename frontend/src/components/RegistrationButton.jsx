import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { cancelRegistration, registerForEvent } from "../services/event.service";
import { getEventStatus } from "../utils/event";
import Alert from "./Alert";
import Button from "./Button";

const closedText = {
  Full: "Event is full",
  Started: "Event has started",
  Cancelled: "Event cancelled",
};

export default function RegistrationButton({ event, onChange }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user.role !== "user") return null;

  const run = async (action) => {
    setLoading(true);
    setError("");
    try {
      await action(event.id);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
    onChange();
  };

  const handleCancel = () => {
    if (window.confirm(`Cancel your registration for ${event.title}?`)) run(cancelRegistration);
  };

  const status = getEventStatus(event);
  const canCancel = event.isRegistered && ["Open", "Full"].includes(status);

  return (
    <div className="space-y-2">
      {canCancel ? (
        <Button variant="secondary" disabled={loading} onClick={handleCancel} className="w-full">
          {loading ? "Cancelling..." : "Cancel registration"}
        </Button>
      ) : (
        <Button
          disabled={loading || status !== "Open"}
          onClick={() => run(registerForEvent)}
          className="w-full"
        >
          {loading ? "Registering..." : closedText[status] || "Register"}
        </Button>
      )}
      <Alert>{error}</Alert>
    </div>
  );
}