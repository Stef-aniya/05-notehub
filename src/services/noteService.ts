import axios from "axios";
import { type CreateNoteDto, type Note, type NoteId } from "../types/note";

const instance = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

interface FetchNotesParams {
  page: number;
  search?: string;
}

export const fetchNotes = async ({
  page,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> => {
  const response = await instance.get("/notes", {
    params: {
      page,
      perPage: 12,
      search,
    },
  });

  return response.data;
};

export const createNote = async ({
  title,
  content,
  tag,
}: CreateNoteDto): Promise<Note> => {
  const response = await instance.post("/notes", {
    title,
    content,
    tag,
  });

  return response.data;
};

export const deleteNote = async (id: NoteId): Promise<Note> => {
  const response = await instance.delete(`/notes/${id}`);
  return response.data;
};
