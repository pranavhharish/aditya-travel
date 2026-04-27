import { cn } from "@/lib/utils";
import type { ElementType } from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: ElementType;
}

export default function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return (
    <Tag className={cn("container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl", className)}>
      {children}
    </Tag>
  );
}
