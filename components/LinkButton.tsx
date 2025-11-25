import React from 'react';
import { ActionButtonProps } from '../types';

export const LinkButton: React.FC<ActionButtonProps> = ({ 
  label, 
  icon: Icon, 
  onClick, 
  variant = 'secondary', 
  pulse = false,
  className = ''
}) => {
  
  const baseStyles = "relative w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold transition-all duration-300 shadow-sm active:scale-95 group";
  
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-brand-200",
    secondary: "bg-white text-gray-800 hover:bg-gray-50 border border-gray-100 shadow-gray-100",
    outline: "bg-transparent border-2 border-brand-500 text-brand-600 hover:bg-brand-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100/50"
  };

  const pulseStyles = pulse ? "animate-subtle-pulse ring-4 ring-brand-200/50" : "";

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${pulseStyles} ${className}`}
    >
      {Icon && <Icon size={20} className={pulse ? "animate-bounce" : "group-hover:scale-110 transition-transform"} />}
      <span className="text-lg tracking-wide">{label}</span>
      
      {/* Decorative shine effect for primary buttons */}
      {variant === 'primary' && (
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
        </div>
      )}
    </button>
  );
};