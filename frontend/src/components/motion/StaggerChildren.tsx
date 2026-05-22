import { Children, type ReactNode } from "react";

import MotionSurface from "./MotionSurface";

interface StaggerChildrenProps {
  children: ReactNode;
  stagger?: number;
  hover?: boolean;
}

export default function StaggerChildren({
  children,
  stagger = 0.07,
  hover = true,
}: StaggerChildrenProps) {
  return (
    <>
      {Children.map(children, (child, index) =>
        child ? (
          <MotionSurface key={index} delay={index * stagger} hover={hover}>
            {child}
          </MotionSurface>
        ) : null,
      )}
    </>
  );
}
