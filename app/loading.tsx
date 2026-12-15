export default function Loading() {
  return (
    <div>
      <div
        className="fixed inset-0 z-[100] bg-black"
        aria-label="Loading page"
        role="status"
      />
      <p>Loading</p>
    </div>
  );
}
