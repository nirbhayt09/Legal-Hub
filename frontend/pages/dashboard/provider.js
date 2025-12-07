import { Trophy, Award, Clock, DollarSign } from 'lucide-react';

export default function ProviderDashboard() {
    const stats = [
        { label: 'Total Earnings', value: '₹12,400', icon: DollarSign, color: 'bg-green-100 text-green-600' },
        { label: 'Consultations', value: '24', icon: Clock, color: 'bg-blue-100 text-blue-600' },
        { label: 'Rating', value: '4.8', icon: Trophy, color: 'bg-yellow-100 text-yellow-600' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Provider Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white overflow-hidden shadow rounded-lg p-5 flex items-center">
                        <div className={`flex-shrink-0 rounded-md p-3 ${stat.color}`}>
                            <stat.icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">{stat.label}</dt>
                                <dd className="text-lg font-bold text-gray-900">{stat.value}</dd>
                            </dl>
                        </div>
                    </div>
                ))}
            </div>

            {/* Gamification Hub */}
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="h-6 w-6 text-gold-accent mr-2" /> Gamification Hub
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Leaderboard */}
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">Top Performing Providers</h3>
                    <ul className="divide-y divide-gray-200">
                        {[1, 2, 3].map((i) => (
                            <li key={i} className="py-3 flex justify-between items-center">
                                <div className="flex items-center">
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${i === 1 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>
                                        {i}
                                    </span>
                                    <span className="text-gray-900 font-medium">Advocate Name</span>
                                </div>
                                <span className="text-gray-500 text-sm">₹{50000 - i * 5000} earned</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Achievements */}
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">Your Achievements</h3>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="flex flex-col items-center p-3 bg-gray-50 rounded">
                            <div className="h-10 w-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-2">
                                <Trophy className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-bold text-gray-700">Top Rated</span>
                        </div>
                        <div className="flex flex-col items-center p-3 bg-gray-50 rounded opacity-50">
                            <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 mb-2">
                                <Clock className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-bold text-gray-500">Quick Responder</span>
                            <span className="text-xxs text-gray-400">(Locked)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
