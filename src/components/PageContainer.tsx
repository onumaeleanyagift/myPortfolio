import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  as?: "div" | "main" | "section";
  className?: string;
  id?: string;
};

const baseClasses = "mx-auto w-full max-w-[1120px] px-5 sm:px-7 lg:px-8";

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
