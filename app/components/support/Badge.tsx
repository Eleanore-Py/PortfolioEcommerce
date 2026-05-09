interface BadgeProps {
  children: React.ReactNode;
  variant?: 'black' | 'white' | 'gray';
  className?: string;
}

export default function Badge({ children, variant = 'black', className = '' }: BadgeProps) {
  const variants = {
    black: 'bg-black text-white',
    white: 'bg-white text-black border border-black',
    gray: 'bg-gray-200 text-black',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
