export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="h-6 w-6 animate-spin rounded-full border border-neutral-900 border-t-transparent" />
    </div>
  );
}

