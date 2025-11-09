import React, { useState } from 'react';
import { Send, Search, MoreVertical, Phone, Video, User, Circle } from 'lucide-react';
import { useWebSocket } from '../../hooks/useWebSocket';

export const Chat: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState('');
  const { messages, sendMessage, isConnected, onlineUsers } = useWebSocket('current-user');

  const chats = [
    {
      id: 1,
      name: 'Ali Valiyev',
      lastMessage: 'React loyihasi bo\'yicha gaplashaylikmi?',
      time: '10:30',
      unread: 2,
      online: onlineUsers.includes('Ali Valiyev')
    },
    {
      id: 2,
      name: 'Malika Karimova',
      lastMessage: 'Django tutorial tayyor bo\'ldi',
      time: '09:15',
      unread: 0,
      online: onlineUsers.includes('Malika Karimova')
    },
    {
      id: 3,
      name: 'Bobur Rahimov',
      lastMessage: 'AI loyihasi uchun dataset kerak',
      time: '08:45',
      unread: 1,
      online: onlineUsers.includes('Bobur Rahimov')
    },
    {
      id: 4,
      name: 'Shahzod Tursunov',
      lastMessage: 'Portfolio websiteni ko\'rdingizmi?',
      time: 'Kecha',
      unread: 0,
      online: onlineUsers.includes('Shahzod Tursunov')
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      sendMessage(newMessage, selectedChat || undefined);
      setNewMessage('');
    }
  };

  return (
    <div className="h-[600px] bg-white rounded-xl shadow-sm border border-gray-200 flex">
      {/* Chat List */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Chatlar</h2>
          <div className="flex items-center space-x-2 mb-3">
            <Circle className={`w-3 h-3 ${isConnected ? 'text-green-500 fill-current' : 'text-red-500'}`} />
            <span className={`text-sm ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
              {isConnected ? 'Ulangan' : 'Ulanmagan'}
            </span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Chat qidirish..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`p-4 cursor-pointer border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                selectedChat === chat.id ? 'bg-blue-50 border-blue-200' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  {chat.online && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 truncate">{chat.name}</h3>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">{chat.unread}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    {chats.find(c => c.id === selectedChat)?.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Circle className={`w-2 h-2 ${
                      chats.find(c => c.id === selectedChat)?.online 
                        ? 'text-green-500 fill-current' 
                        : 'text-gray-400 fill-current'
                    }`} />
                    <p className={`text-sm ${
                      chats.find(c => c.id === selectedChat)?.online 
                        ? 'text-green-600' 
                        : 'text-gray-500'
                    }`}>
                      {chats.find(c => c.id === selectedChat)?.online ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.filter(msg => !msg.chatId || msg.chatId === selectedChat).map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'Me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl ${
                      message.sender === 'Me'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    {message.sender !== 'Me' && (
                      <p className="text-xs font-medium mb-1 opacity-70">{message.sender}</p>
                    )}
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'Me' ? 'text-blue-200' : 'text-gray-500'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Xabar yozing..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Yuborish</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Chat tanlang</h3>
              <p className="text-gray-600">Suhbatni boshlash uchun chap tarafdan chatni tanlang</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};