
import React from 'react';

interface FractionProps {
  num: React.ReactNode;
  den: React.ReactNode;
}

export const Fraction: React.FC<FractionProps> = ({ num, den }) => (
  <span className="inline-flex flex-col items-center align-middle mx-1 leading-tight text-center">
    <span className="border-b border-slate-900 px-1 pb-0.5 min-w-[1.2rem]">{num}</span>
    <span className="pt-0.5 min-w-[1.2rem]">{den}</span>
  </span>
);
