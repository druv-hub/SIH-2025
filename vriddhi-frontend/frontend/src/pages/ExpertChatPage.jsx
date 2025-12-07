import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';

// Mock data
const mockExperts = [
  { id: 1, name: 'Dr. Anya Sharma', photo: 'https://i.pravatar.cc/150?img=1', online: true },
  { id: 2, name: 'Ravi Kumar', photo: 'https://i.pravatar.cc/150?img=2', online: false },
  { id: 3, name: 'Sunita Patel', photo: 'https://i.pravatar.cc/150?img=3', online: true },
  { id: 4, name: 'Vikram Singh', photo: 'https://i.pravatar.cc/150?img=4', online: true },
  { id: 5, name: 'Priya Desai', photo: 'https://i.pravatar.cc/150?img=5', online: false },
];

const mockMessages = [
    { from: 'expert', text: 'Hello! How can I help you with your farm today?' },
    { from: 'user', text: 'Hi Dr. Sharma, I have a question about wheat crops.' },
];

const ExpertChatPage = () => {
  const { id } = useParams();
  const expert = mockExperts.find(e => e.id === parseInt(id));

  if (!expert) {
    return <div className="p-8">Expert not found.</div>;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white shadow-md p-4 flex items-center z-10">
        <Link to="/experts" className="mr-4 text-gray-600 hover:text-gray-800">
          <ArrowLeft size={24} />
        </Link>
        <img src={expert.photo} alt={expert.name} className="w-10 h-10 rounded-full mr-3" />
        <div>
          <h2 className="font-bold">{expert.name}</h2>
          <p className={`text-sm ${expert.online ? 'text-green-600' : 'text-gray-500'}`}>
            {expert.online ? 'Online' : 'Offline'}
          </p>
        </div>
      </header>
      
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="flex flex-col space-y-4">
            {mockMessages.map((msg, index) => (
                <div key={index} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3 rounded-lg max-w-md ${msg.from === 'user' ? 'bg-green-600 text-white' : 'bg-white'}`}>
                        {msg.text}
                    </div>
                </div>
            ))}
        </div>
      </main>

      <footer className="p-4 bg-white border-t">
        <div className="flex items-center">
          <input type="text" placeholder="Type your message..." className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" />
          <button className="ml-3 p-3 bg-green-600 text-white rounded-full hover:bg-green-700">
            <Send size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ExpertChatPage;
