'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { fieldClass } from '@/lib/formField';
import { cn } from '@/lib/utils';

/**
 * Password field with our own show/hide button. The native controls of Edge (`::-ms-reveal`, `::-ms-clear`) are hidden,
 * and the right padding keeps the layout if a browser or password manager still injects its own icon.
 */
const PasswordInput = ({ className, disabled, ...props }: Omit<React.ComponentProps<'input'>, 'type'>) => {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="relative w-full">
      <Input
        {...props}
        type={visible ? 'text' : 'password'}
        disabled={disabled}
        autoCapitalize="none"
        spellCheck={false}
        className={fieldClass({ className: cn('pr-13 [&::-ms-clear]:hidden [&::-ms-reveal]:hidden', className) })}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        disabled={disabled}
        aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        aria-pressed={visible}
        onClick={() => setVisible((value) => !value)}
        className="text-carbon-300 hover:text-carbon-500 absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer hover:bg-transparent"
      >
        <Icon className="size-5" />
      </Button>
    </div>
  );
};

export default PasswordInput;
