import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/client";
import { getEvents } from "../api/event-service";
import type { CampusEvent, Category } from "../types/campus-event";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const categories: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

function EventsPage() {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    getEvents({
      search: searchText.trim() || undefined,
      category: category || undefined,
    })
      .then((list) => {
        if (active) {
          setEvents(list);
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
  }, [searchText, category]);

  const hasFilter = searchText.trim() !== "" || category !== "";

  return (
    <>
      <h2 className="bolum-baslik">Tüm Etkinlikler</h2>
      <EventFilter
        searchText={searchText}
        category={category}
        categories={categories}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />
      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <>
          {events.length > 0 && (
            <p id="sonuc" className="sonuc">
              {events.length} etkinlik listeleniyor.
            </p>
          )}
          <EventList
            events={events}
            emptyText={
              hasFilter
                ? "Aramanıza uygun etkinlik bulunamadı."
                : "Henüz etkinlik yok."
            }
          />
        </>
      )}
    </>
  );
}

export default EventsPage;
