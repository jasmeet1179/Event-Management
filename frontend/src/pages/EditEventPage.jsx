import { useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminSubPage from "../components/AdminSubPage";
import Alert from "../components/Alert";
import EventForm from "../components/EventForm";
import { useApi } from "../hooks/useApi";
import { getEvent, updateEvent } from "../services/event.service";

export default function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const loadEvent = useCallback(() => getEvent(id), [id]);
  const { data, error, loading } = useApi(loadEvent);

  const handleSave = async (values) => {
    await updateEvent(id, values);
    navigate("/admin");
  };

  return (
    <AdminSubPage title="Edit event">
      <Alert>{error}</Alert>
      {loading && <p className="text-slate-600">Loading event...</p>}
      {data && <EventForm event={data.event} onSave={handleSave} />}
    </AdminSubPage>
  );
}