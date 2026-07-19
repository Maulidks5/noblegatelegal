type IconProps = {
    className?: string;
    strokeWidth?: number;
};

function ScaleBase({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M12 3v18M5 8h14M7 8l-3 6h6L7 8Zm10 0-3 6h6l-3-6ZM8 21h8"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function Briefcase({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M5 7h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M3 12.5h18M10 12.5v1.2h4v-1.2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function Landmark({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m4 9 8-5 8 5H4Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M6 10.5V18M10 10.5V18M14 10.5V18M18 10.5V18M4 20h16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    );
}

export function Banknote({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16v10H4V7Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M7 10.5h.01M17 13.5h.01M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    );
}

export function Gavel({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m13 5 6 6M10 8l6 6M8 10l-2 2 6 6 2-2M15 4l5 5-2 2-5-5 2-2ZM4 20h10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function Plane({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 19h16M7 16l10-10a2 2 0 0 1 2.8 2.8L10 18H6l1-2Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="m14 8 2 5M9 13l-3-2" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    );
}

export function Users({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19a5.5 5.5 0 0 1 11 0" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M16.5 11.5a2.5 2.5 0 1 0 0-5M15.5 14.5A4.5 4.5 0 0 1 21 19" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    );
}

export function Home({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 11.5 12 5l8 6.5V20H5.5a1.5 1.5 0 0 1-1.5-1.5v-7Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M10 20v-5h4v5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function Shield({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3 5 6v5.8c0 4.2 2.8 7.5 7 9.2 4.2-1.7 7-5 7-9.2V6l-7-3Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function Lightbulb({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 18h6M10 21h4M8 13.5a6 6 0 1 1 8 0c-.9.8-1.3 1.8-1.3 3H9.3c0-1.2-.4-2.2-1.3-3Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function Menu({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    );
}

export function X({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    );
}

export function ArrowRight({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function ArrowLeft({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function ArrowUp({ className, strokeWidth = 1.8 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export const Award = ScaleBase;
export const BadgeCheck = Shield;
export const Globe2 = ScaleBase;
export const HeartHandshake = ScaleBase;
export const Lock = Shield;
export const Mail = ScaleBase;
export const MapPin = ScaleBase;
export const Phone = ScaleBase;
export const Quote = ScaleBase;
export const Scale = ScaleBase;
export const Send = ScaleBase;
export const ShieldCheck = Shield;
export const Sparkles = ScaleBase;
export const Target = ScaleBase;
export const Zap = ScaleBase;
