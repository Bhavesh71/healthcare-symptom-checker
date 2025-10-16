import { Activity } from 'lucide-react';

const Header = () => (
  <header className="flex items-center space-x-3 select-none
                     bg-[rgba(255,255,255,0.05)] backdrop-blur-md
                     border border-[rgba(255,255,255,0.1)] rounded-2xl
                     px-4 py-3 md:px-6 md:py-4 shadow-[inset_0_0_10px_rgba(255,255,255,0.05),0_2px_8px_rgba(0,0,0,0.3)]">
    {/* Neon glowing icon */}
    <Activity
      size={28}
      className="text-[#00BFFF] shadow-[0_0_6px_#00BFFF,0_0_12px_#6A5ACD]"
    />
    
    {/* Gradient title */}
    <h1 className="text-2xl md:text-3xl font-semibold
                   bg-gradient-to-r from-[#00BFFF] to-[#6A5ACD]
                   bg-clip-text text-transparent
                   drop-shadow-[0_0_3px_rgba(0,191,255,0.6)]">
      Healthcare Symptom Checker
    </h1>
  </header>
);

export default Header;
