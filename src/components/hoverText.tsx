interface HoverTextProps {
    text: string;
    hoverText: string;
    className?: string;
  }
  
const HoverText: React.FC<HoverTextProps> = ({ text, hoverText, className }) => {
    return (
        <div className={`group cursor-pointer relative ${className ?? ""}`}>
        <p className="transition-opacity duration-300 group-hover:hidden group-hover:opacity-0">
            {text}
        </p>
        <p className="hidden opacity-0 transition-opacity duration-300 group-hover:block group-hover:opacity-100">
            {hoverText}
        </p>
        </div>
    );
};

export default HoverText;