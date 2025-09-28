
import * as React from 'react';
export function Badge({ className='', variant='default', ...props }: React.HTMLAttributes<HTMLSpanElement> & {variant?: 'default'|'secondary'|'outline'}) {
  const variants:any = {
    default: 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900',
    secondary: 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-100',
    outline: 'border border-slate-300 dark:border-slate-700'
  };
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${variants[variant]} ${className}`} {...props}/>;
}
