export default function LoadingCard() {
  return (
    <article className="car-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="car-info">
        <div className="skeleton skeleton-line skeleton-short" />
        <div className="skeleton skeleton-line skeleton-title" />
        <div className="skeleton skeleton-line skeleton-medium" />
        <div className="skeleton skeleton-line skeleton-price" />
      </div>
    </article>
  );
}
