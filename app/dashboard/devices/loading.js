export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-10 w-48 bg-gray-200 rounded"></div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="h-10 w-full md:w-1/3 bg-gray-200 rounded mb-6"></div>
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="h-12 bg-gray-100 rounded w-full"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
