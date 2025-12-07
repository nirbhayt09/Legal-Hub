import { Star, ShieldCheck, MapPin } from 'lucide-react';

export default function ProviderCard({ provider }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-gray-200 rounded-full overflow-hidden">
                        {/* Placeholder for avatar */}
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl font-bold">
                            {provider.name[0]}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                            {provider.name}
                            {provider.badges?.includes('Verified') && <ShieldCheck className="h-4 w-4 text-blue-500 ml-1" />}
                        </h3>
                        <p className="text-primary font-medium">{provider.specialization}</p>
                        <div className="flex items-center text-gray-500 text-sm mt-1">
                            <MapPin className="h-3 w-3 mr-1" />
                            {provider.location}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-700 text-sm">
                    <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
                    <span className="font-bold">{provider.rating}</span>
                </div>
                <span className="text-gray-900 font-bold">₹{provider.hourlyRate}/min</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                {provider.badges.map(badge => (
                    <span key={badge} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {badge}
                    </span>
                ))}
            </div>

            <button className="mt-6 w-full bg-primary hover:bg-primary-dark text-white font-medium py-2 rounded-lg transition-colors">
                Book Consultation
            </button>
        </div>
    );
}
