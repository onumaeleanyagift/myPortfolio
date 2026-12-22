import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  as?: "div" | "main" | "section";
  className?: string;
  id?: string;
};

const baseClasses = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10";

export default function PageContainer({
  children,
  as = "div",
  className = "",
  id,
}: PageContainerProps) {
  const Component = as;

  return (
    <Component id={id} className={`${baseClasses} ${className}`.trim()}>
      {children}
    </Component>
  );
}
