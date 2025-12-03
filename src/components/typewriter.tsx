import React from "react";
import { useTypewriter } from "../utils/TypeWriter";

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 40, delay = 0, className }) => {
  const displayed = useTypewriter(text, speed, delay);

  return <span className={className}>{displayed}</span>;
};

export default Typewriter;
