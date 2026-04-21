export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-16">
      <div
        className="w-10 h-10 rounded-full border-2 border-muted border-t-accent animate-spin"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
