export default function SkeletonCard() {
  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border animate-pulse">
      {/* Image */}
      <div className="aspect-square bg-muted" />
      {/* Content */}
      <div className="p-3 space-y-2">
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/3" />
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="h-8 bg-muted rounded mt-3" />
      </div>
    </div>
  );
}
