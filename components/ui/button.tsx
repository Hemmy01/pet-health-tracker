import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background shadow-sm',
          {
            'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-blue-500/40 hover:brightness-110': variant === 'default',
            'border border-white/60 bg-white/80 text-slate-900 hover:bg-white': variant === 'outline',
            'bg-white/90 text-gray-900 hover:bg-white': variant === 'secondary',
            'bg-transparent text-white/80 hover:text-white': variant === 'ghost',
            'underline-offset-4 hover:underline text-white': variant === 'link',
            'h-10 py-2 px-5': size === 'default',
            'h-9 px-4 rounded-lg text-sm': size === 'sm',
            'h-12 px-6 rounded-2xl text-base': size === 'lg',
            'h-10 w-10 rounded-full p-0': size === 'icon',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }