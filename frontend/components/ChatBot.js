import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', text: 'Hello! I am your Legal Assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');

    const toggle = () => setIsOpen(!isOpen);

    const sendMessage = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessages = [...messages, { role: 'user', text: input }];
        setMessages(newMessages);
        setInput('');

        // Mock AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'assistant', text: 'Thank you for your query. I recommend consulting a specialist for this matter. Would you like me to find a lawyer?' }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {!isOpen && (
                <button
                    onClick={toggle}
                    className="bg-primary hover:bg-primary-dark text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                    <MessageSquare className="h-6 w-6" />
                </button>
            )}

            {isOpen && (
                <div className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 flex flex-col overflow-hidden border border-gray-200">
                    <div className="bg-primary p-4 flex justify-between items-center text-white">
                        <h3 className="font-semibold flex items-center">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Legal Assistant
                        </h3>
                        <button onClick={toggle} className="hover:bg-primary-dark rounded p-1">
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="flex-grow h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-800'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={sendMessage} className="p-4 bg-white border-t border-gray-200 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your question..."
                            className="flex-grow border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                        />
                        <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-primary-dark">
                            <Send className="h-4 w-4" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
