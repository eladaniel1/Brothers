import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import SiteLayout, { PageHero, Section } from '@/components/SiteLayout';
import { company } from '@/data/site';

const links = [
    { to: '/', label: 'Home', desc: 'Return to the homepage to see our services.' },
    { to: '/services', label: 'Services', desc: 'Browse kitchen, bathroom, addition and general contracting services.' },
    { to: '/areas-we-serve', label: 'Areas We Serve', desc: 'See the counties and communities we build across.' },
    { to: '/quote', label: 'Free Quote', desc: 'Tell us about your project and request a free estimate.' },
];

const NotFoundPage = () => (
    <SiteLayout>
        <Helmet>
            <title>Page Not Found | Brothers Remodelers</title>
            <meta name="description" content="The page you were looking for could not be found. Browse our services, areas we serve, or request a free quote." />
            <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <PageHero
            title="This page wasn’t found."
            subtitle={`The page you were looking for may have moved. Call ${company.phone} or use the links below.`}
            crumbs={[{ label: '404' }]}
        />
        <Section>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {links.map(({ to, label, desc }) => (
                    <div key={to} className="border-t border-neutral-300 pt-5">
                        <h2 className="t-h4"><Link to={to} className="hover:text-[var(--red)]">{label}</Link></h2>
                        <p className="t-body mt-1">{desc}</p>
                    </div>
                ))}
            </div>
        </Section>
    </SiteLayout>
);

export default NotFoundPage;
