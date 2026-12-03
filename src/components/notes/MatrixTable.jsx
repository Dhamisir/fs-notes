import { cn } from "@/lib/utils";

const styles = {
  compact: {
    table: "max-w-full text-sm",
    caption: "mb-1 text-xs",
    cell: "min-w-8 rounded px-1.5 py-1 sm:min-w-9",
    active: "border-sky-300 bg-sky-100 text-sky-950 dark:border-sky-600 dark:bg-sky-950 dark:text-sky-100",
  },
  comparison: {
    table: "w-full table-fixed",
    caption: "mb-2 text-sm",
    cell: "rounded-md px-2 py-2",
    active: "border-amber-500 bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-100",
  },
};

export function MatrixTable({ label, rows, active = [], variant = "compact" }) {
  const style = styles[variant];

  return (
    <table className={cn("border-separate border-spacing-1 text-center font-mono", style.table)}>
      <caption className={cn("text-left font-sans font-semibold", style.caption)}>{label}</caption>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((value, columnIndex) => (
              <td
                key={columnIndex}
                className={cn(
                  "border bg-background",
                  style.cell,
                  active.includes(rowIndex * row.length + columnIndex) && cn("font-bold", style.active),
                )}
              >
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
