import { useNavigate } from "react-router-dom";
import AdminSubPage from "../components/AdminSubPage";
import EventForm from "../components/EventForm";
import { createEvent } from "../services/event.service";

export default function CreateEventPage() {
  const navigate = useNavigate();

  const handleSave = async (values) => {
    await createEvent(values);
    navigate("/admin");
  };

  return (
    <AdminSubPage title="Create event">
      <EventForm onSave={handleSave} />
    </AdminSubPage>
  );
}