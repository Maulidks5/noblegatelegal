import type { HTMLAttributes } from 'react';

type MotionFadeProps = HTMLAttributes<HTMLDivElement> & {
    delay?: number;
};

export function MotionFade({ delay: _delay = 0, className, children, ...props }: MotionFadeProps) {
    return (
        <div className={className} {...props}>
            {children}
        </div>
    );
}
