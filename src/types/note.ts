export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tag: string;
}
export type NoteId = Note["id"];

export type NoteTag = "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";
export interface CreateNoteDto {
  title: string;
  content: string;
  tag: string;
}
