import React from 'react';
import { lowerTitle } from '@/lib/format';
import { brandsFor } from '@/data/brands';

// "Brands we install" block for service pages. Renders nothing for a service
// without a brand list.
const BrandsSection = ({ slug, title }) => {
    const groups = brandsFor(slug);
    if (!groups.length) return null;

    return (
        <>
            <h3 className="t-h3 mt-12">Brands we install</h3>
            <p className="t-body mt-3">
                These are the {lowerTitle(title)} brands we install most often in the Tampa Bay and Sarasota region.
            </p>
            <dl className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                {groups.map(([category, names]) => (
                    <div key={category} className="py-4">
                        <dt className="t-label">{category}</dt>
                        <dd className="mt-2 flex flex-wrap gap-2">
                            {names.map((name) => (
                                <span key={name} className="chip">
                                    {name}
                                </span>
                            ))}
                        </dd>
                    </div>
                ))}
            </dl>
        </>
    );
};

export default BrandsSection;
