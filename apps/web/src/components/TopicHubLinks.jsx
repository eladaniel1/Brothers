import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cityHubLinks, hubLinks } from '@/data/topicRoutes';

const TopicHubLinks = ({ id, heading }) => {
    const group = hubLinks[id];
    if (!group) return null;
    return (
        <>
            <h3 className="font-display mt-12 text-2xl font-bold uppercase">{heading || group.heading}</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {group.links.map((item) => (
                    <li key={item.to} className="min-w-0">
                        <Link to={item.to} className="group flex min-w-0 items-center justify-between gap-3 border border-neutral-200 px-4 py-3 text-sm font-semibold hover:border-[hsl(var(--brand))]">
                            <span className="min-w-0 break-words">{item.label}</span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 group-hover:text-[hsl(var(--brand))]" />
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
};

export const CityTopicLinks = ({ citySlug }) => {
    const links = cityHubLinks[citySlug];
    if (!links?.length) return null;
    return (
        <>
            <h3 className="font-display mt-12 text-2xl font-bold uppercase">Local project pages</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {links.map((item) => (
                    <li key={item.to} className="min-w-0">
                        <Link to={item.to} className="group flex min-w-0 items-center justify-between gap-3 border border-neutral-200 px-4 py-3 text-sm font-semibold hover:border-[hsl(var(--brand))]">
                            <span className="min-w-0 break-words">{item.label}</span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 group-hover:text-[hsl(var(--brand))]" />
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default TopicHubLinks;
