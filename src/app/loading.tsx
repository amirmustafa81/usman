export default function Loading() {
  return (
    <div className="loading-page container" role="status" aria-label="Loading page">
      <div className="skeleton" />
      <div className="skeleton short" />
      <div className="skeleton block" />
    </div>
  );
}
