import {
    Banknote,
    Briefcase,
    Gavel,
    Home,
    Landmark,
    Lightbulb,
    Plane,
    Scale,
    Shield,
    Users,
} from '@/Components/Icons';

export const serviceIconOptions = [
    { value: 'briefcase', label: 'Briefcase' },
    { value: 'landmark', label: 'Landmark' },
    { value: 'banknote', label: 'Banknote' },
    { value: 'scale', label: 'Scale' },
    { value: 'gavel', label: 'Gavel' },
    { value: 'plane', label: 'Plane' },
    { value: 'users', label: 'Users' },
    { value: 'home', label: 'Home' },
    { value: 'shield', label: 'Shield' },
    { value: 'lightbulb', label: 'Lightbulb' },
];

export const serviceIcons = {
    banknote: Banknote,
    briefcase: Briefcase,
    gavel: Gavel,
    home: Home,
    landmark: Landmark,
    lightbulb: Lightbulb,
    plane: Plane,
    scale: Scale,
    shield: Shield,
    users: Users,
};

export type ServiceIconName = keyof typeof serviceIcons;

export function getServiceIcon(icon?: string) {
    return serviceIcons[(icon || 'scale') as ServiceIconName] ?? Scale;
}
