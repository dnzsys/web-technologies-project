import { api } from "./client";
import type { CampusEvent, EventPayload } from "../types/campus-event";

export async function getEvents(params?: {
  search?: string;
  category?: string;
}): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search) {
    query.search = params.search;
  }
  if (params?.category) {
    query.category = params.category;
  }
  const res = await api.get<CampusEvent[]>("/events", { params: query });
  return res.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const res = await api.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const res = await api.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(payload: EventPayload): Promise<CampusEvent> {
  const res = await api.post<CampusEvent>("/events", payload);
  return res.data;
}

export async function updateEvent(
  id: string,
  payload: Partial<EventPayload>
): Promise<CampusEvent> {
  const res = await api.patch<CampusEvent>(`/events/${id}`, payload);
  return res.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await api.delete(`/events/${id}`);
}
