import { format } from 'date-fns';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

export default function Timeline({ items }) {
    if (!items || items.length === 0) return <p className="text-gray-500">No events found.</p>;

    return (
        <div className="flow-root">
            <ul className="-mb-8">
                {items.map((event, eventIdx) => (
                    <li key={event._id || eventIdx}>
                        <div className="relative pb-8">
                            {eventIdx !== items.length - 1 ? (
                                <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                            ) : null}
                            <div className="relative flex space-x-3">
                                <div>
                                    <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white 
                    ${event.status === 'done' ? 'bg-green-500' :
                                            event.status === 'in-progress' ? 'bg-blue-500' :
                                                event.status === 'rejected' ? 'bg-red-500' : 'bg-gray-300'}`}>
                                        {event.status === 'done' ? <CheckCircle2 className="h-5 w-5 text-white" /> :
                                            event.status === 'in-progress' ? <Clock className="h-5 w-5 text-white" /> :
                                                <Circle className="h-5 w-5 text-white" />}
                                    </span>
                                </div>
                                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5 border min-h-[4rem] rounded-lg p-3 bg-white shadow-sm ml-2">
                                    <div>
                                        <p className="text-sm text-gray-900 font-medium">Stage: {event.stage}</p>
                                        <p className="text-sm text-gray-600 mt-1">{event.note}</p>
                                    </div>
                                    <div className="whitespace-nowrap text-right text-sm text-gray-500">
                                        <time dateTime={event.timestamp}>{format(new Date(event.timestamp), 'MMM d, yyyy h:mm a')}</time>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
