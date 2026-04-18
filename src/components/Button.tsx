"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all duration-200";

  const variants = {
    primary: "bg-accent text-white hover:bg-accent-dark shadow-md hover:shadow-lg",
    outline:
      "border-2 border-white/80 text-white hover:bg-white hover:text-slate-800",
  };

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </Link>
    </motion.div>
  );
}
