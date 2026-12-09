import { useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { formatDate } from "../utils/format-date";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState<string>("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>
      <p>
        <Link className="buton" to="/admin/new">
          + Yeni etkinlik
        </Link>
      </p>
      {actionError && (
        <p className="mesaj mesaj-hata" role="alert">
          {actionError}
        </p>
      )}
      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : events.length === 0 ? (
        <p className="sonuc">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && event.owner === user._id);
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          className="buton"
                          to={`/admin/${event._id}/edit`}
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="buton buton-sil"
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          Sil
                        </button>
                      </>
                    ) : (
                      <span className="bilgi">Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

export default AdminPage;
