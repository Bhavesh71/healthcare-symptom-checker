<div className="relative min-h-screen flex justify-center items-center p-4">
  <div
    className="absolute inset-0 bg-cover bg-center opacity-10 blur-sm"
    style={{ backgroundImage: "url('/assets/healthcare-background.jpg')" }}
  ></div>

  <div className="relative w-full max-w-3xl">
    {/* Chat GlassCard here */}
     <GlassCard className="flex flex-col h-[80vh] md:h-[85vh] p-0 overflow-hidden border-2 border-[#00BFFF]/20">
          {/* Header */}
          <Header />


          {/* Chat messages */}
          <div
            ref={containerRef}
            className="flex-grow overflow-y-auto px-6 py-4 scrollbar-thin scrollbar-thumb-[#00BFFF] scrollbar-track-transparent space-y-3"
          >
            {messages.map((msg, idx) => (
              <MessageBubble key={idx} message={msg.message} sender={msg.sender} />
            ))}
            {loading && <LoadingSpinner />}
          </div>

          {/* Error message */}
          {error && (
            <div className="text-red-400 text-center mb-2 select-none text-sm font-medium">
              {error}
            </div>
          )}

          {/* Chat input */}
          <ChatInput onSend={handleSend} />
        </GlassCard>
  </div>
</div>
