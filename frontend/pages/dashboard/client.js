import { useState } from 'react';
import { Search, Filter, Cpu } from 'lucide-react';
import ProviderCard from '../../components/ProviderCard';

export default function ClientDashboard() {
    const [filter, setFilter] = useState('');

    const providers = [
        { id: 1, name: 'Advocate Priya Sharma', specialization: 'Divorce Lawyer', location: 'Mumbai', rating: 4.8, hourlyRate: 1500, badges: ['Top Rated'] },
        { id: 2, name: 'Advocate Rahul Verma', specialization: 'Criminal Lawyer', location: 'Delhi', rating: 4.5, hourlyRate: 2000, badges: ['Verified'] },
        { id: 3, name: 'Notary Anita Desai', specialization: 'Notary', location: 'Bangalore', rating: 4.9, hourlyRate: 500, badges: ['Pro Bono Hero'] },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">

                {/* Filters Sidebar */}
                <div className="w-full lg:w-1/4">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="text-lg font-semibold mb-4 flex items-center">
                            <Filter className="h-5 w-5 mr-2" /> Filters
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary">
                                    <option>All Locations</option>
                                    <option>Mumbai</option>
                                    <option>Delhi</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                                <input type="range" className="w-full" />
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>₹500</span>
                                    <span>₹5000+</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Widget */}
                    <div className="bg-green-50 p-6 rounded-lg shadow-sm border border-green-100 mt-6">
                        <h3 className="text-lg font-semibold text-primary-dark mb-2 flex items-center">
                            <Cpu className="h-5 w-5 mr-2" /> AI Recommendation
                        </h3>
                        <p className="text-sm text-green-800 mb-4">
                            Describe your case to find the best match.
                        </p>
                        <textarea className="w-full border-green-200 rounded-md p-2 text-sm" rows="3" placeholder="e.g. Property dispute in family..."></textarea>
                        <button className="mt-2 w-full bg-primary text-white text-sm py-2 rounded">Find Best Match</button>
                    </div>
                </div>

                {/* Listings */}
                <div className="w-full lg:w-3/4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Legal Professionals</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {providers.map(p => (
                            <ProviderCard key={p.id} provider={p} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
