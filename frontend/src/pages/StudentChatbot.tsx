import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Sparkles, MessageSquare, Loader2, User } from 'lucide-react';

interface ChatMessage {
  text: string;
  isAi: boolean;
}

export const StudentChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { text: "Hello! I am your TalentBridge AI Career advisor. Ask me about resume optimization, eligibility rules, or interview schedules.", isAi: true }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { text: userMessage, isAi: false }]);
    setLoading(true);

    try {
      const res = await axios.post('/api/v1/students/chat', { message: userMessage });
      setMessages(prev => [...prev, { text: res.data.reply, isAi: true }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { text: "Sorry, I lost connection to the TalentBridge AI NLP core. Please try again.", isAi: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] p-6 max-w-4xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary fill-primary/10" />
          AI Placement Chatbot
        </h1>
        <p className="text-sm text-muted-foreground">Receive real-time feedback on careers, resumes, and hiring eligibility</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 rounded-xl border border-border bg-card p-6 shadow-sm overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 max-w-[80%] ${
              msg.isAi ? 'mr-auto' : 'ml-auto flex-row-reverse'
            }`}
          >
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold shrink-0 ${
              msg.isAi ? 'bg-primary' : 'bg-secondary text-foreground border border-border'
            }`}>
              {msg.isAi ? <Sparkles className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </div>
            
            <div className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${
              msg.isAi 
                ? 'bg-secondary/40 text-foreground rounded-tl-none border border-border' 
                : 'bg-primary text-white rounded-tr-none'
            }`}>
              <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-start gap-3 mr-auto max-w-[80%]">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold shrink-0 animate-pulse">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="rounded-2xl bg-secondary/40 text-muted-foreground rounded-tl-none border border-border px-4 py-3 text-sm flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Analyzing profile context...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input panel */}
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about eligibility or resumes..."
          className="flex-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="flex items-center justify-center rounded-xl bg-primary px-5 text-white hover:bg-primary/95 disabled:opacity-50 transition-all shadow-md shadow-primary/15"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
