const Logo = ({ className = '' }) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-xl">
        DV
      </div>
      <span className="text-2xl font-bold text-white">Darew Ventures</span>
    </div>
  );
};

export default Logo;
