import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cityHubLinks, hubLinks } from '@/data/topicRoutes';

const TopicHubLinks = ({ id, heading }) => {
    const group = hubLinks[id];
    if (!group) return null;
    return (
        <>
            <h3 className="t-h3 mt-12">{heading || group.heading}</h3>
            <ul className="link-list mt-4">
                {group.links.map((item) => (
                    <li key={item.to} className="min-w-0">
                        <Link to={item.to} className="link-row min-w-0">
                            <span className="min-w-0 break-words">{item.label}</span>
                            <ArrowRight className="link-row-arrow" />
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
            <h3 className="t-h3 mt-12">Local project pages</h3>
            <ul className="link-list mt-4">
                {links.map((item) => (
                    <li key={item.to} className="min-w-0">
                        <Link to={item.to} className="link-row min-w-0">
                            <span className="min-w-0 break-words">{item.label}</span>
                            <ArrowRight className="link-row-arrow" />
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default TopicHubLinks;
