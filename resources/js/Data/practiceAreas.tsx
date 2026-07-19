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
import type { ComponentType } from 'react';

export type PracticeArea = {
    slug: string;
    icon: ComponentType<{ className?: string; strokeWidth?: number }>;
    title: string;
    description: string;
    detail: string;
};

export const practiceAreas: PracticeArea[] = [
    {
        slug: 'commercial-corporate-law',
        icon: Briefcase,
        title: 'Commercial & Corporate Law',
        description: 'Business formation, corporate governance, contracts, transactions and advisory support.',
        detail: 'We advise companies, investors and entrepreneurs on entity formation, governance, commercial contracts, regulatory requirements, due diligence and business transactions.',
    },
    {
        slug: 'tax',
        icon: Landmark,
        title: 'Tax',
        description: 'Tax compliance, planning, advisory support and dispute handling.',
        detail: 'Our tax practice supports individuals and businesses with compliance, planning, regulatory correspondence and practical advice for local and cross-border matters.',
    },
    {
        slug: 'banking-finance',
        icon: Banknote,
        title: 'Banking & Finance',
        description: 'Finance documentation, lending, securities and regulatory advisory.',
        detail: 'We assist lenders, borrowers and sponsors with facility documentation, secured transactions, project finance and financial regulatory requirements.',
    },
    {
        slug: 'dispute-resolution',
        icon: Scale,
        title: 'Dispute Resolution',
        description: 'Mediation, arbitration and negotiated settlements focused on practical outcomes.',
        detail: 'We help clients resolve disputes through strategy, negotiation, mediation and arbitration with a focus on efficient, enforceable and commercially sensible outcomes.',
    },
    {
        slug: 'litigation',
        icon: Gavel,
        title: 'Litigation (Criminal & Civil)',
        description: 'Court representation and litigation strategy for civil and criminal matters.',
        detail: 'Our litigation practice handles civil and criminal representation, pleadings, applications, hearings, trial strategy and enforcement with disciplined preparation at each stage.',
    },
    {
        slug: 'immigration',
        icon: Plane,
        title: 'Immigration',
        description: 'Work permits, residence permits, investor support and corporate mobility.',
        detail: 'We support individuals, investors and employers with permit strategy, application preparation, compliance and ongoing mobility needs.',
    },
    {
        slug: 'employment-labour',
        icon: Users,
        title: 'Employment & Labor Relations',
        description: 'Employment contracts, policies, disciplinary matters and labor disputes.',
        detail: 'We advise on employment contracts, workplace policies, restructuring, disciplinary processes, termination risk and dispute management.',
    },
    {
        slug: 'conveyance',
        icon: Home,
        title: 'Conveyance',
        description: 'Land transactions, title verification, leases and property transfers.',
        detail: 'Our property team manages due diligence, lease drafting, title checks, transfer documentation and transaction completion support.',
    },
    {
        slug: 'insurance',
        icon: Shield,
        title: 'Insurance',
        description: 'Coverage advisory, claims support and insurance-related disputes.',
        detail: 'We assist insurers, brokers and policyholders with coverage analysis, claims strategy, regulatory questions and insurance disputes.',
    },
    {
        slug: 'intellectual-property',
        icon: Lightbulb,
        title: 'Intellectual Property',
        description: 'Trademarks, copyrights, licensing and intellectual property protection.',
        detail: 'We help clients protect brands, creative assets and commercial know-how through registrations, licensing, enforcement and advisory work.',
    },
];
