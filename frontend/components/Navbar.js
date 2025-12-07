import Link from 'next/link';
import { Scale, Menu, User } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="bg-background border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link href="/" className="flex-shrink-0 flex items-center">
                            <Scale className="h-8 w-8 text-primary" />
                            <span className="ml-2 text-2xl font-bold text-gray-900 tracking-tight">LegalHub</span>
                        </Link>
                    </div>
                    <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-8">
                        <Link href="/find-lawyer" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                            Find a Lawyer
                        </Link>
                        <Link href="/resources" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                            Knowledge Bank
                        </Link>
                        <Link href="/auth/login" className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
