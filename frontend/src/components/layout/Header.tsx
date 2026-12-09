import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { useEvents } from "../../context/EventsContext";

const routeMeta = [
  {
    path: "/",
    title: "Kampüs Etkinlikleri",
    text: "Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.",
  },
  {
    path: "/events",
    title: "Tüm Etkinlikler",
    text: "Kampüste düzenlenen tüm etkinlikler.",
  },
  { path: "/admin", title: "Etkinlik Yönetimi" },
  { path: "/admin/new", title: "Etkinlik Ekle" },
  { path: "/admin/:id/edit", title: "Etkinlik Güncelle" },
  { path: "/login", title: "Giriş Yap" },
  { path: "/register", title: "Kayıt Ol" },
  { path: "/forgot-password", title: "Şifremi Unuttum" },
];

function Header() {
  const { pathname } = useLocation();
  const { events } = useEvents();

  const detailMatch =
    matchPath("/events/:id", pathname) ??
    matchPath("/admin/:id/edit", pathname);
  const matchedEvent = detailMatch
    ? events.find((e) => e._id === detailMatch.params.id)
    : undefined;

  const matchedRoute = routeMeta.find((item) => matchPath(item.path, pathname));
  const title = matchedEvent
    ? matchedEvent.title
    : matchedRoute
      ? matchedRoute.title
      : "Sayfa Bulunamadı";
  const text = matchedEvent
    ? `${matchedEvent.category} · ${matchedEvent.location}`
    : matchedRoute?.text;

  useEffect(() => {
    const base = "Kampüs Etkinlikleri";
    document.title = title === base ? base : `${title} — ${base}`;
  }, [title]);

  return (
    <header className="site-baslik">
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </header>
  );
}

export default Header;
