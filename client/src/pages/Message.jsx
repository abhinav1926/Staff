import { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Phone, 
  Video, 
  Send, 
  Paperclip, 
  ChevronLeft, 
  MoreVertical, 
  CheckCheck, 
  MessageSquare 
} from 'lucide-react';

const INITIAL_CONTACTS = [
  {
    id: 'john-doe',
    name: "John Doe's Parent",
    student: 'John Doe (Class 10-A)',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    initials: 'JD',
    unread: true,
    lastTime: '10m ago',
    online: true,
  },
  {
    id: 'emma-smith',
    name: "Emma Smith's Parent",
    student: 'Emma Smith (Class 10-A)',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    initials: 'ES',
    unread: false,
    lastTime: '1h ago',
    online: false,
  },
  {
    id: 'david-miller',
    name: "David Miller's Parent",
    student: 'David Miller (Class 10-B)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    initials: 'DM',
    unread: false,
    lastTime: '3h ago',
    online: true,
  },
  {
    id: 'sophia-jones',
    name: "Sophia Jones's Parent",
    student: 'Sophia Jones (Class 9-A)',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80',
    initials: 'SJ',
    unread: false,
    lastTime: '2d ago',
    online: false,
  },
];

const INITIAL_MESSAGES = {
  'john-doe': [
    { id: 1, sender: 'parent', text: "Hello Mrs. Sarah, I wanted to ask about the math assignment due today. John is having some trouble with the last question.", time: '9:30 AM', date: 'Today' },
    { id: 2, sender: 'teacher', text: "Hello! The last question is a bonus calculus challenge. He can skip it if it's too difficult, or try referencing section 3.2 in the textbook.", time: '9:45 AM', date: 'Today' },
    { id: 3, sender: 'parent', text: "Okay, thank you so much! We will look at that section together.", time: '10:15 AM', date: 'Today' },
  ],
  'emma-smith': [
    { id: 1, sender: 'parent', text: "Good evening. Emma is not feeling well today and has a mild fever. I don't think she can make it to school tomorrow.", time: '8:12 PM', date: 'Yesterday' },
    { id: 2, sender: 'teacher', text: "I'm sorry to hear that. Please take care of her! I will mark her as excused and send over the homework materials when she's feeling better.", time: '8:45 PM', date: 'Yesterday' },
    { id: 3, sender: 'parent', text: "Thank you, that would be very helpful. Have a good night.", time: '9:00 PM', date: 'Yesterday' },
  ],
  'david-miller': [
    { id: 1, sender: 'teacher', text: "Hi, just wanted to share that David did exceptionally well in today's science quiz! He scored 20/20.", time: '2:15 PM', date: 'Yesterday' },
    { id: 2, sender: 'parent', text: "Thank you for the update on science grades! He was very excited about the quiz. We appreciate your support.", time: '3:30 PM', date: 'Yesterday' },
  ],
  'sophia-jones': [
    { id: 1, sender: 'parent', text: "Hello, when will the report cards for unit test 2 be released?", time: '11:00 AM', date: 'Wednesday' },
    { id: 2, sender: 'teacher', text: "Hi, we are finalizing the marks upload this week. The portal report cards should be visible by Monday morning.", time: '11:35 AM', date: 'Wednesday' },
    { id: 3, sender: 'parent', text: "Great, thanks for the quick reply!", time: '11:40 AM', date: 'Wednesday' },
  ],
};

export default function Message() {
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activeContactId, setActiveContactId] = useState('john-doe');
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeContactId, messages]);

  const activeContact = contacts.find(c => c.id === activeContactId);
  const currentChat = messages[activeContactId] || [];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const timeString = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const newMsgObj = {
      id: Date.now(),
      sender: 'teacher',
      text: newMessage,
      time: timeString,
      date: 'Today',
    };

    setMessages(prev => ({
      ...prev,
      [activeContactId]: [...(prev[activeContactId] || []), newMsgObj],
    }));

    setNewMessage('');

    setContacts(prev => prev.map(c => {
      if (c.id === activeContactId) {
        return {
          ...c,
          lastTime: 'Just now',
          unread: false,
        };
      }
      return c;
    }));
  };

  const handleSelectContact = (id) => {
    setActiveContactId(id);
    setShowChatOnMobile(true);
    setContacts(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, unread: false };
      }
      return c;
    }));
  };

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.student.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-12rem)] min-h-[480px] flex bg-white rounded-2xl border border-[#E8EAF0] overflow-hidden shadow-2xs font-sans">
      {/* Left Contacts list */}
      <div className={`
        w-full lg:w-80 border-r border-[#E8EAF0] flex flex-col h-full bg-white flex-shrink-0
        ${showChatOnMobile ? 'hidden lg:flex' : 'flex'}
      `}>
        {/* Search */}
        <div className="p-4 border-b border-[#E8EAF0]">
          <h1 className="text-base font-bold text-slate-800 mb-3 tracking-tight">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search parents or students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-[#F7F8FA] border border-[#E8EAF0] rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-slate-700 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
          {filteredContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => handleSelectContact(contact.id)}
              className={`
                w-full flex items-start gap-3 p-3 rounded-xl transition-all text-left cursor-pointer border-none
                ${contact.id === activeContactId 
                  ? 'bg-[#EEF2FF] text-[#4F46E5]' 
                  : 'hover:bg-[#F7F8FA] text-slate-750'
                }
              `}
            >
              <div className="relative flex-shrink-0">
                <img 
                  src={contact.avatar} 
                  alt={contact.name} 
                  className="w-10 h-10 rounded-full object-cover border border-[#E8EAF0]" 
                />
                {contact.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold text-slate-800 truncate">{contact.name}</span>
                  <span className="text-[9px] text-slate-455 font-bold whitespace-nowrap ml-1">{contact.lastTime}</span>
                </div>
                <p className="text-[9px] text-slate-400 font-bold truncate mt-0.5">{contact.student}</p>
                <div className="flex justify-between items-center mt-1">
                  <p className={`text-[11px] truncate leading-tight flex-1 ${contact.unread ? 'font-black text-[#4F46E5]' : 'font-medium text-slate-500'}`}>
                    {messages[contact.id] ? messages[contact.id][messages[contact.id].length - 1].text : 'No messages'}
                  </p>
                  {contact.unread && (
                    <span className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full flex-shrink-0 ml-1.5" />
                  )}
                </div>
              </div>
            </button>
          ))}
          {filteredContacts.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400 font-bold">
              No contacts found
            </div>
          )}
        </div>
      </div>

      {/* Right Conversation panel */}
      <div className={`
        flex-1 flex flex-col h-full bg-[#F7F8FA]
        ${showChatOnMobile ? 'flex' : 'hidden lg:flex'}
      `}>
        {activeContact ? (
          <>
            {/* Active Header */}
            <div className="h-16 bg-white border-b border-[#E8EAF0] px-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowChatOnMobile(false)}
                  className="lg:hidden p-1.5 text-slate-500 hover:text-slate-850 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors border-none bg-transparent"
                  aria-label="Back to contacts"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="relative">
                  <img
                    src={activeContact.avatar}
                    alt={activeContact.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8EAF0]"
                  />
                  {activeContact.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                  )}
                </div>

                <div className="text-left">
                  <h2 className="text-xs font-bold text-slate-850 leading-none">{activeContact.name}</h2>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">{activeContact.online ? 'Online' : 'Offline'}</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-all cursor-pointer bg-transparent border-none">
                  <Phone size={16} />
                </button>
                <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-all cursor-pointer bg-transparent border-none">
                  <Video size={16} />
                </button>
                <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-all cursor-pointer bg-transparent border-none">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {currentChat.map((msg, i) => {
                const isMe = msg.sender === 'teacher';
                const showDivider = i === 0 || currentChat[i - 1].date !== msg.date;

                return (
                  <div key={msg.id} className="space-y-1.5">
                    {showDivider && (
                      <div className="flex items-center justify-center py-2.5">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-white border border-[#E8EAF0] px-2.5 py-1 rounded-full shadow-2xs">
                          {msg.date}
                        </span>
                      </div>
                    )}
                    
                    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] ${isMe ? 'text-right' : 'text-left'}`}>
                        <div className={`
                          px-4 py-3 rounded-2xl text-xs font-semibold leading-relaxed shadow-3xs inline-block text-left
                          ${isMe 
                            ? 'bg-[#4F46E5] text-white rounded-br-xs' 
                            : 'bg-white text-slate-800 rounded-bl-xs border border-[#E8EAF0]'
                          }
                        `}>
                          {msg.text}
                        </div>

                        <div className={`flex items-center gap-1.5 mt-1 text-[9px] text-slate-450 font-bold ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <span>{msg.time}</span>
                          {isMe && (
                            <CheckCheck size={11} className="text-[#4F46E5]" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="h-20 bg-white border-t border-[#E8EAF0] px-4 flex items-center gap-3 flex-shrink-0">
              <button
                type="button"
                className="p-2.5 text-slate-400 hover:text-slate-650 hover:bg-slate-50 rounded-xl transition-all cursor-pointer bg-transparent border-none flex-shrink-0"
              >
                <Paperclip size={18} strokeWidth={2.5} />
              </button>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="w-full pl-4 pr-4 py-2.5 bg-[#F7F8FA] border border-[#E8EAF0] rounded-xl text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-slate-700 placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                disabled={!newMessage.trim()}
                className={`
                  p-3 rounded-xl transition-all shadow-sm flex items-center justify-center flex-shrink-0 cursor-pointer border-none
                  ${newMessage.trim() 
                    ? 'bg-[#4F46E5] text-white hover:bg-indigo-700 active:scale-[0.98]' 
                    : 'bg-slate-100 text-slate-350 cursor-not-allowed'
                  }
                `}
              >
                <Send size={16} strokeWidth={2.5} />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-450 p-6">
            <MessageSquare size={48} className="text-slate-300 mb-3" />
            <p className="text-sm font-bold">Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}
