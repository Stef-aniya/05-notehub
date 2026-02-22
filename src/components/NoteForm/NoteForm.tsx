import { Form, Formik, Field } from "formik";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "../../services/noteService";
import css from "./NoteForm.module.css";

interface NoteFromProps {
  onClose: () => void;
}

export default function NoteForm({ onClose }: NoteFromProps) {
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notes"],
      });
      onClose();
    },
  });
  return (
    <Formik
      initialValues={{
        title: "",
        content: "",
        tag: "Todo",
      }}
      onSubmit={(values: { title: string; content: string; tag: string }) => {
        createMutation.mutate(values);
      }}
    >
      <Form className={css.form}>
        <Field name="title" placeholder="Title" />

        <Field name="content" as="textarea" />

        <Field name="tag" as="select">
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </Field>

        <button type="submit">Create note</button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </Form>
    </Formik>
  );
}
