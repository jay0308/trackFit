import { cn } from '@/utils/cn';
import { colors, colorCombos } from '@/utils/colors';
import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className={`text-sm font-medium ${colors.text.secondary}`}>
            {label}
          </label>
        )}
        <input
          className={cn(
            'flex h-10 w-full rounded-md bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2',
            colorCombos.input.default,
            error && colorCombos.input.error,
            colors.text.primary,
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className={`text-sm ${colors.error.main}`}>{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input }; 