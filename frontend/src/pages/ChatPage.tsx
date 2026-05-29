import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { socketService } from '../services/socket';
import axios from 'axios';
import { LogOut, Hash, Send, User as UserIcon } from 'lucide-react';

interface Channel {
  id: string;
  name: string;
  type: string;
}

interface Message {
  id: string;
  content: string;
  sender: { username: string; avatar?: string };
  createdAt: string;
}

export default function ChatPage() {
  const { user, accessToken, logout } = useAuthStore();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    if (accessToken) {
      socketService.connect();
      fetchChannels();
    }
    return () => socketService.disconnect();
  }, [accessToken]);

  useEffect(() => {
    if (activeChannel) {
      socketService.emit('joinRoom', activeChannel.id);
      fetchMessages(activeChannel.id);
      
      socketService.on('newMessage', (message: Message) => {
        setMessages((prev) => [...prev, message]);
      });
    }
    return () => {
      if (activeChannel) socketService.off('newMessage');
    };
  }, [activeChannel]);

  const fetchChannels = async () => {
    try {
      const res = await axios.get('http://localhost:3000/channels', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setChannels(res.data);
      if (res.data.length > 0) setActiveChannel(res.data[0]);
    } catch (err) {
      console.error('Failed to fetch channels');
    }
  };

  const fetchMessages = async (channelId: string) => {
    try {
      const res = await axios.get(`http://localhost:3000/messages/channel/${channelId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setMessages(res.data.reverse());
    } catch (err) {
      console.error('Failed to fetch messages');
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChannel) return;
    
    socketService.emit('sendMessage', {
      channelId: activeChannel.id,
      content: newMessage,
    });
    setNewMessage('');
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h1 className="font-bold text-xl">Rocket.Chat</h1>
          <button onClick={logout} title="Logout">
            <LogOut size={20} className="text-gray-500 hover:text-red-500" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Channels</p>
          {channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChannel(ch)}
              className={`w-full flex items-center space-x-2 px-2 py-1.5 rounded-md transition ${
                activeChannel?.id === ch.id ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Hash size={18} />
              <span>{ch.name || 'Direct Message'}</span>
            </button>
          ))}
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
            <UserIcon size={20} />
          </div>
          <span className="font-medium truncate">{user?.username}</span>
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">
        {activeChannel ? (
          <>
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center">
              <Hash size={20} className="mr-2 text-gray-500" />
              <h2 className="font-bold text-lg">{activeChannel.name}</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded bg-gray-200 dark:bg-gray-800 flex-shrink-0 flex items-center justify-center">
                    <UserIcon size={24} />
                  </div>
                  <div>
                    <div className="flex items-baseline space-x-2">
                      <span className="font-bold">{msg.sender.username}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="mt-1">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 rounded-lg p-2">
                <input
                  type="text"
                  placeholder={`Message #${activeChannel.name}`}
                  className="flex-1 bg-transparent border-none focus:ring-0"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <button type="submit" className="text-blue-600 hover:text-blue-500">
                  <Send size={20} />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Select a channel to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
