import Navbar from './Navbar';
import ChatBot from './ChatBot';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <ChatBot />
            <footer className="bg-gray-50 border-t border-gray-200 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
                    &copy; 2025 LegalHub. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
