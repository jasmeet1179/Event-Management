import { useState } from "react";
import { Link } from "react-router-dom";
import { cancelEvent } from "../services/event.service";
import { formatDate, hasStarted } from "../utils/event";
import EventStatus from "./EventStatus";

const linkStyle = "font-medium text-teal-800 underline";

export default function AdminEventRow({ event, onChange, onError }) {
  const [loading, setLoading] = useState(false);
  const canChange = event.status === "active" && !hasStarted(event);

  const handleCancel = async () => {
    const message = `Cancel ${event.title}? It has ${event.registeredSeats} registered users. This cannot be undone.`;
    if (!window.confirm(message)) return;

    setLoading(true);
    onError("");
    try {
      await cancelEvent(event.id);
    } catch (err) {
      onError(err.message);
    }
    setLoading(false);
    onChange();
  };

  return (
    <tr className="border-t border-slate-200">
      <td className="px-4 py-3 font-medium">{event.title}</td>
      <td className="px-4 py-3 whitespace-nowrap">{formatDate(event.date)}</td>
      <td className="px-4 py-3 whitespace-nowrap">
        {event.registeredSeats} / {event.totalSeats}
      </td>
      <td className="px-4 py-3">
        <EventStatus event={event} />
      </td>
      <td className="px-4 py-3">
        <div className="flex gap-4 whitespace-nowrap">
          <Link to={`/admin/events/${event.id}/registrations`} className={linkStyle}>
            Registrations
          </Link>
          {canChange && (
            <>
              <Link to={`/admin/events/${event.id}/edit`} className={linkStyle}>
                Edit
              </Link>
              <button
                onClick={handleCancel}
                disabled={loading}
                className="cursor-pointer font-medium text-red-700 underline disabled:opacity-60"
              >
                {loading ? "Cancelling..." : "Cancel event"}
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}