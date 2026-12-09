import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import type { CampusEvent } from "../types/campus-event";
import EventDetail from "../components/events/EventDetail";

function EventDetailPage() {
  const { id } = useParams();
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
          <Link className="buton" to="/events">
            ← Listeye dön
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">{event.title}</h2>
      <EventDetail event={event} />
    </>
  );
}

export default EventDetailPage;
