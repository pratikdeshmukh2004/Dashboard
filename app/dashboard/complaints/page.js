import ComplaintsManager from '@/components/ComplaintsManager';

export default function ComplaintsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Complaint Management System</h1>
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
        <ComplaintsManager />
      </div>
    </div>
  );
}
