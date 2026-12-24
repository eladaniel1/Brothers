import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/SiteLayout';
import { tradePageCities } from '@/data/localCities';
import { localTrades } from '@/data/localTrades';

// "Popular services in <city>" links from a city's area page to its
// trade-by-city pages. Renders nothing for cities without local trade pages.
const LocalTradeLinks = ({ areaUrl }) => {
    const city = tradePageCities.find((c) => c.areaUrl === areaUrl || c.areaUrl === `${areaUrl}/`);
    if (!city) return null;
    return (
        <Section width="wide" className="border-t border-neutral-200">
            <h2 className="t-h2">Popular services in {city.name}</h2>
            <ul className="link-list wide mt-8">
                {localTrades.map((t) => (
                    <li key={t.slug}>
                        <Link to={`/services/${t.slug}/${city.slug}`} className="link-row h-full">
                            {t.name}
                            <ArrowRight className="link-row-arrow" />
                        </Link>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default LocalTradeLinks;
