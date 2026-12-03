import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Button = ({ text, url }) => {
  return (
    <Link href={url || "#"} className="btn btnPrimary">
      {text}
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
};

export default Button;
