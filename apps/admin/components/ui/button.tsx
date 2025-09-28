
import * as React from 'react';
import cn from 'classnames';
export function Button({ className='', variant='default', size='md', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {variant?: 'default'|'outline'|'ghost'; size?: 'sm'|'md'|'icon'}) {
  const base = 'inline-flex items-center justify-center font-medium transition focus:outline-none';
  const variants:any = {
    default: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white',
    outline: 'border border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900',
    ghost: 'hover:bg-slate-100 dark:hover:bg-slate-900'
  };
  const sizes:any = {
    sm: 'h-9 px-3 rounded-xl text-sm',
    md: 'h-10 px-4 rounded-2xl text-sm',
    icon: 'h-10 w-10 rounded-2xl'
  };
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props}/>;
}
