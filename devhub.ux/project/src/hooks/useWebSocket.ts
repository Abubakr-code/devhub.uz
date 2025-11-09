import { useState, useEffect, useRef, useCallback } from 'react';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  type: 'text' | 'system';
  chatId?: number;
}

interface WebSocketHook {
  messages: Message[];
  sendMessage: (content: string, chatId?: number) => void;
  isConnected: boolean;
  onlineUsers: string[];
}

export const useWebSocket = (userId: string): WebSocketHook => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const ws = useRef<WebSocket | null>(null);

  // Simulate WebSocket connection
  useEffect(() => {
    // Simulate connection
    setIsConnected(true);
    
    // Simulate online users
    setOnlineUsers(['Ali Valiyev', 'Malika Karimova', 'Bobur Rahimov']);

    // Simulate incoming messages
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const randomMessages = [
          'Salom! Qanday ishlar?',
          'React loyihasi bo\'yicha yordam kerakmi?',
          'Yangi tutorial chiqdi, ko\'ring!',
          'AI loyihasi uchun hamkorlik qilaylikmi?',
          'Portfolio websiteni ko\'rdim, ajoyib!',
          'Django bilan API yaratish haqida savol bor',
          'Figma dizaynni kod qilish kerak',
          'Freelance ish topildi, kimga kerak?'
        ];
        
        const randomSenders = ['Ali Valiyev', 'Malika Karimova', 'Bobur Rahimov', 'Shahzod Tursunov'];
        
        const newMessage: Message = {
          id: Date.now().toString(),
          sender: randomSenders[Math.floor(Math.random() * randomSenders.length)],
          content: randomMessages[Math.floor(Math.random() * randomMessages.length)],
          timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
          type: 'text'
        };
        
        setMessages(prev => [...prev, newMessage]);
      }
    }, 5000);

    return () => {
      clearInterval(interval);
      setIsConnected(false);
    };
  }, [userId]);

  const sendMessage = useCallback((content: string, chatId?: number) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'Me',
      content,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
      chatId
    };
    
    setMessages(prev => [...prev, newMessage]);
  }, []);

  return {
    messages,
    sendMessage,
    isConnected,
    onlineUsers
  };
};