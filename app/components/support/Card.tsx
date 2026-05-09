interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-lg p-6 ${
        hover ? 'hover:shadow-lg transition-shadow duration-300' : 'shadow-md'
      } ${className}`}
    >
      {children}
    </div>
  );
}
