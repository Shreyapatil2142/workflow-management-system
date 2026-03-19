export default function StatusBadge({ status }) {
    const colors = {
        PENDING: 'bg-yellow-100 text-yellow-800',
        ACCEPTED: 'bg-green-100 text-green-800',
        REJECTED: 'bg-red-100 text-red-800',
        PLANNING: 'bg-blue-100 text-blue-800',
        DESIGNING: 'bg-purple-100 text-purple-800',
        MANUFACTURING: 'bg-indigo-100 text-indigo-800',
        QUALITY: 'bg-orange-100 text-orange-800',
        COMPLETED: 'bg-teal-100 text-teal-800',
    };

    const badgeColor = colors[status] || 'bg-gray-100 text-gray-800';

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColor}`}>
            {status}
        </span>
    );
}
