import ReactPaginate from "react-paginate";
import css from "./Pagination.module.css";

interface PaginationProps {
  totalPages: number;
  page: number;
  onChange: (page: number) => void;
}

export default function Pagination({
  totalPages,
  page,
  onChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      className={css.pagination}
      pageCount={totalPages}
      forcePage={page - 1}
      onPageChange={(event) => {
        const newPage = event.selected + 1;
        onChange(newPage);
      }}
    />
  );
}
