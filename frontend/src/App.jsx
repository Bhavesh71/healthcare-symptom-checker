import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

import GlassCard from './components/GlassCard';
import Header from './components/Header';
import ChatInput from './components/ChatInput';
import MessageBubble from './components/MessageBubble';
import LoadingSpinner from './components/LoadingSpinner';

// // Loading spinner component
// const LoadingSpinner = () => ();

export default function App() {
  const [messages, setMessages] = useState([
    { message: 'Hello! How can I help you today?', sender: 'ai' },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const containerRef = useRef(null);

  const addMessage = (msg, sender) => {
    setMessages((prev) => [...prev, { message: msg, sender }]);
  };

  const formatAIResponse = (reply) => {
    if (reply.raw) return reply.raw;
    let text = `📌 Summary:\n${reply.summary}\n\n`;
    if (reply.possible_conditions?.length) {
      text += `⚕️ Possible Conditions:\n`;
      reply.possible_conditions.forEach((cond, idx) => {
        text += `${idx + 1}. ${cond.name}: ${cond.description}\n`;
      });
      text += '\n';
    }
    text += `⚠️ Risk Level: ${reply.risk_level}\n\n`;
    text += `💡 Recommendations:\n${reply.recommendations}`;
    return text;
  };

  const handleSend = async (text) => {
    setError(null);
    addMessage(text, 'user');
    setLoading(true);

    try {
      const response = await fetch('https://healthcare-symptom-checker-pgga.vercel.app/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, message: text }),
      });
      const data = await response.json();

      if (data.reply) {
        const displayText = formatAIResponse(data.reply);
        addMessage(displayText, 'ai');

        if (!sessionId && data.sessionId) setSessionId(data.sessionId);
      } else {
        setError('No response from AI.');
      }
    } catch (err) {
      setError('Failed to fetch AI response.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, loading]);


return (
    <div className="min-h-screen flex justify-center items-center p-4 relative overflow-hidden bg-gradient-to-br from-[#0B1A2C] to-[#051021]">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-[98%] md:max-w-6xl flex flex-col space-y-4 z-10"
      >
        <GlassCard className="flex flex-col h-[95vh] md:h-[95vh] p-0 overflow-hidden border-2 border-[#00BFFF]/20">
          <Header />
          <div
            ref={containerRef}
            className="flex-grow overflow-y-auto px-6 py-4 scrollbar-thin scrollbar-thumb-[#00BFFF] scrollbar-track-transparent space-y-3"
          >
            {messages.map((msg, idx) => (
              <MessageBubble key={idx} message={msg.message} sender={msg.sender} />
            ))}
            {loading && <LoadingSpinner />}
          </div>

          {error && (
            <div className="text-red-400 text-center mb-2 select-none text-sm font-medium">
              {error}
            </div>
          )}

          <ChatInput onSend={handleSend} />
        </GlassCard>
      </motion.div>
    </div>
  );
}
