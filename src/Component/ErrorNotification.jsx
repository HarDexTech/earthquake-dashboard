export default function ErrorNotification({
  error,
  backgroundColor = "bg-mag-6",
  onClose
}) {
  if (!error) return null;

  return (
    <div
      role="alert"
      className={`absolute bottom-5 right-2 z-1000 flex w-100 min-h-10 items-start gap-2 rounded border border-card p-2 ${backgroundColor}`}
    >
      <div className="flex-1 wrap-break-word p-3">{error?.message ?? error}</div>

      <button
        type="button"
        className="close shrink-0 self-start p-2"
        aria-label="Close notification"
        onClick={onClose}
      >
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}
