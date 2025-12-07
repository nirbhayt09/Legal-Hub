import Link from 'next/link';
import { Search, Gavel, FileText, CheckCircle } from 'lucide-react';
import ProviderCard from '../components/ProviderCard';

export default function Home() {
    // Mock data for showcase
    const topProviders = [
        { id: 1, name: 'Advocate Priya Sharma', specialization: 'Divorce Lawyer', location: 'Mumbai', rating: 4.8, hourlyRate: 1500, badges: ['Top Rated'] },
        { id: 2, name: 'Advocate Rahul Verma', specialization: 'Criminal Lawyer', location: 'Delhi', rating: 4.5, hourlyRate: 2000, badges: ['Verified'] },
        { id: 3, name: 'Notary Anita Desai', specialization: 'Notary', location: 'Bangalore', rating: 4.9, hourlyRate: 500, badges: ['Pro Bono Hero'] },
    ];

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative bg-background overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center lg:text-left lg:flex lg:items-center">
                    <div className="lg:w-1/2">
                        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                            <span className="block">Find an expert Lawyer</span>
                            <span className="block text-primary">for your case</span>
                        </h1>
                        <p className="mt-4 max-w-md mx-auto text-lg text-gray-500 sm:text-xl md:mt-5 md:max-w-3xl lg:mx-0">
                            Connect with top-rated advocates, arbitrators, and legal consultants. Trusted, accessible, and secure.
                        </p>
                        <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                            <Link href="/auth/register?role=client" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark md:py-4 md:text-lg md:px-10">
                                I'm a Client
                            </Link>
                            <Link href="/auth/register?role=provider" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-gold-accent hover:bg-yellow-400 md:py-4 md:text-lg md:px-10">
                                I am a Legal Provider
                            </Link>
                        </div>
                    </div>
                    <div className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center">
                        {/* Using a placeholder or SVG if no image gen allowed yet, but I can't gen image. 
                 I'll write a descriptive placeholder div. */}
                        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-md w-full">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-primary">
                                    <CheckCircle />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Verified Professionals</h3>
                                    <p className="text-gray-500 text-sm">Bar Council ID Checked</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                    <Gavel />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Expert Legal Advice</h3>
                                    <p className="text-gray-500 text-sm">Across all categories</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                                    <FileText />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Seamless Documentation</h3>
                                    <p className="text-gray-500 text-sm">E-sign & storage</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Search Section */}
            <section className="bg-white py-12 border-y border-gray-100">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="relative shadow-md rounded-lg">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-4 border-none rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary sm:text-lg bg-gray-50"
                            placeholder="Search for legal services (e.g., Divorce, Property, Criminal, Notary)..."
                        />
                    </div>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {['Divorce', 'Property', 'Criminal', 'Corporate', 'Family'].map(tag => (
                            <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-gray-200">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Showcase Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Trusted Legal Service Providers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {topProviders.map(provider => (
                        <ProviderCard key={provider.id} provider={provider} />
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Link href="/dashboard/client" className="text-primary font-semibold hover:text-primary-dark">
                        View all providers &rarr;
                    </Link>
                </div>
            </section>
        </div>
    );
}
