import React from 'react';

const MessageBubble = ({ message, sender = 'ai' }) => {
  const isUser = sender === 'user';

  return (
    <div className={`flex mb-8 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`
          max-w-[80%] px-5 py-3 md:px-6 md:py-4 rounded-3xl
          whitespace-pre-wrap text-sm md:text-base
          transition-all duration-300
          ${isUser
            ? `bg-[rgba(0,191,255,0.85)] backdrop-blur-md
               shadow-[0_4px_20px_rgba(0,191,255,0.6)]
               hover:shadow-[0_6px_25px_rgba(0,191,255,0.8)]
               text-white`
            : `bg-[rgba(255,255,255,0.08)] backdrop-blur-lg
               border border-[rgba(255,255,255,0.2)]
               shadow-[0_4px_15px_rgba(0,191,255,0.25), inset_0_0_15px_rgba(255,255,255,0.1)]
               hover:shadow-[0_6px_20px_rgba(0,191,255,0.35), inset_0_0_20px_rgba(255,255,255,0.12)]
               text-[#E0E8F9]`
          }
        `}
      >
        {message}
      </div>
    </div>
  );
};

export default MessageBubble;
