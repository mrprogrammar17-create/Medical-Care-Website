/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

interface StatCounterProps {
  end: number;
  suffix?: string;
  label: string;
  id: string;
}

export default function StatCounter({ end, suffix = '', label, id }: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds animation
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end]);

  return (
    <div id={id} className="text-center p-6 rounded-2xl glass-panel shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="text-4xl md:text-5xl font-display font-bold text-blue-600 dark:text-blue-400 mb-2">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-xs md:text-sm font-medium tracking-wide uppercase text-gray-500 dark:text-gray-400">
        {label}
      </div>
    </div>
  );
}
