import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { getErrorMessage } from "../../api/client";
import type {
  Category,
  EventFormData,
  EventFormErrors,
} from "../../types/campus-event";
import { validateEvent } from "../../utils/validate-event";

interface EventFormProps {
  initialData: EventFormData;
  submitText: string;
  onSubmit: (data: EventFormData) => Promise<void>;
}

const categories: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

function EventForm({ initialData, submitText, onSubmit }: EventFormProps) {
  const [data, setData] = useState<EventFormData>(initialData);
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const found = validateEvent(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      await onSubmit(data);
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <>
      {submitError && (
        <p className="mesaj mesaj-hata" role="alert">
          {submitError}
        </p>
      )}
      <form className="form" noValidate onSubmit={handleSubmit}>
        <p className="alan">
          <label htmlFor="title">Etkinlik Adı</label>
          <input
            id="title"
            name="title"
            type="text"
            maxLength={80}
            placeholder="Örn. Kariyer Günleri 2026"
            value={data.title}
            onChange={handleChange}
            aria-invalid={errors.title ? true : undefined}
          />
          <span className="hata-metni">{errors.title}</span>
        </p>

        <p className="alan">
          <label htmlFor="category">Kategori</label>
          <select
            id="category"
            name="category"
            value={data.category}
            onChange={handleChange}
            aria-invalid={errors.category ? true : undefined}
          >
            <option value="">Seçiniz</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <span className="hata-metni">{errors.category}</span>
        </p>

        <p className="alan">
          <label htmlFor="date">Tarih</label>
          <input
            id="date"
            name="date"
            type="date"
            value={data.date}
            onChange={handleChange}
            aria-invalid={errors.date ? true : undefined}
          />
          <span className="hata-metni">{errors.date}</span>
        </p>

        <p className="alan">
          <label htmlFor="time">Saat</label>
          <input
            id="time"
            name="time"
            type="time"
            value={data.time}
            onChange={handleChange}
            aria-invalid={errors.time ? true : undefined}
          />
          <span className="hata-metni">{errors.time}</span>
        </p>

        <p className="alan">
          <label htmlFor="location">Yer</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="Örn. A Blok Konferans Salonu"
            value={data.location}
            onChange={handleChange}
            aria-invalid={errors.location ? true : undefined}
          />
          <span className="hata-metni">{errors.location}</span>
        </p>

        <p className="alan">
          <label htmlFor="capacity">Kontenjan</label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            value={data.capacity}
            onChange={handleChange}
            aria-invalid={errors.capacity ? true : undefined}
          />
          <span className="hata-metni">{errors.capacity}</span>
        </p>

        <p className="alan">
          <label htmlFor="description">Açıklama</label>
          <textarea
            id="description"
            name="description"
            rows={5}
            value={data.description}
            onChange={handleChange}
            aria-invalid={errors.description ? true : undefined}
          />
          <span className="hata-metni">{errors.description}</span>
        </p>

        <p className="form-butonlar">
          <button type="submit" className="buton" disabled={submitting}>
            {submitting ? "Gönderiliyor..." : submitText}
          </button>
        </p>
      </form>
    </>
  );
}

export default EventForm;
