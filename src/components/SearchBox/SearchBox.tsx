import css from "../SearchBox/SearchBox.module.css";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBox({ value, onChange }: SearchBoxProps) {
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      value={value}
      onChange={(event) => {
        const newValue = event.target.value;
        onChange(newValue);
      }}
    />
  );
}
