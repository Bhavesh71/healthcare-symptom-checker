import React, { useState } from 'react';
import { Send } from 'lucide-react';

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() !== '') {
      onSend(text);
      setText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="flex items-center w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.25)] backdrop-blur-md rounded-2xl p-2 md:p-3 shadow-inner transition-all"
      style={{
        boxShadow:
          'inset 0 2px 12px rgba(255, 255, 255, 0.1), inset 0 -2px 6px rgba(0,0,0,0.25)',
      }}
    >
      <textarea
        rows={1}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Type your symptoms or questions..."
        className="flex-grow resize-none bg-transparent outline-none text-white placeholder-white/50 px-4 py-3 md:py-4 rounded-xl border border-transparent focus:border-[#00BFFF] focus:shadow-[0_0_10px_#00BFFF] transition-all text-sm md:text-base"
      />
      <button
        onClick={handleSend}
        className="ml-3 md:ml-4 p-3 md:p-3 rounded-full bg-gradient-to-tr from-[#00BFFF] to-[#6A5ACD] hover:from-[#33CCFF] hover:to-[#8A2BE2] shadow-[0_0_10px_#00BFFF,0_0_20px_#6A5ACD] hover:shadow-[0_0_15px_#33CCFF,0_0_30px_#8A2BE2] transition-all flex items-center justify-center"
        aria-label="Send message"
      >
        <Send size={20} color="white" />
      </button>
    </div>
  );
};

export default ChatInput;
