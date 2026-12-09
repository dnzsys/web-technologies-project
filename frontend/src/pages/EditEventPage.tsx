import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent } from "../types/campus-event";
import { apiDateToInput } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

function EditEventPage() {
  const { id } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    setEvent(null);

    getEventById(id)
      .then((data) => {
        if (active) {
          setEvent(data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <p className="sonuc">Yükleniyor...</p>;
  }

  if (error || !event) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">
          {error || "Kayıt bulunamadı."}
        </p>
        <p>
          <Link className="buton" to="/admin">
            ← Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  if (user && event.owner !== user._id) {
    return (
      <>
        <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
        <p className="mesaj mesaj-hata" role="alert">
          Bu etkinlik size ait değil.
        </p>
        <p>
          <Link className="buton" to="/admin">
            ← Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        key={event._id}
        initialData={{
          title: event.title,
          category: event.category,
          date: apiDateToInput(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}

export default EditEventPage;
