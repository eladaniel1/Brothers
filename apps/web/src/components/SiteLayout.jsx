import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { company, legalName, logoOnDarkUrl, logoUrl } from '@/data/site';
import { countyLinks, guideLinks, serviceGroups } from '@/data/navigation';
import LcpImage from '@/components/LcpImage';

export const LICENSE_URL = 'https://www.myfloridalicense.com/portalsearches/VerifyLicensee/LicenseDetail?ID=1C3E502F9E8BF71B16D232BF63A31C8C';

export const Section = ({ children, className = '', id, width = 'wide' }) => {
    const navy = /--ink|bg-navy/.test(className);
    const tint = /neutral-50|bg-tint/.test(className);
    const ruled = /border-t/.test(className);
    return (
        <section id={id} className={['sec', navy && 'bg-navy', tint && 'bg-tint', ruled && !tint && !navy && 'sec-ruled'].filter(Boolean).join(' ')}>
            <div className="wrap">{width === 'narrow' ? <div className="measure">{children}</div> : children}</div>
        </section>
    );
};

export const Crumbs = ({ items }) => (
    <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        {items.map((crumb) => (
            <React.Fragment key={crumb.label}>
                <span aria-hidden="true">/</span>
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
            </React.Fragment>
        ))}
    </nav>
);

export const PageHero = ({ title, subtitle, image, crumbs = [], imageAlt, afterTitle = null, actions = null }) => (
    <section className={`phero ${image ? 'has-photo' : ''}`}>
        <div className="phero-copy">
            <Crumbs items={crumbs} />
            <h1>{title}</h1>
            {afterTitle}
            {subtitle ? <p className="lead">{subtitle}</p> : null}
            {actions ? <div className="btns">{actions}</div> : null}
        </div>
        {image ? (
            <div className="phero-photo">
                <LcpImage src={image} alt={imageAlt ?? (typeof title === 'string' ? title : '')} sizes="50vw" fetchPriority="high" decoding="sync" width="1440" height="960" />
            </div>
        ) : null}
    </section>
);

export const CtaBand = ({ heading = 'Tell us what you want built.', text = 'We will set a time to see the space, then send you a written, line-item proposal.' }) => (
    <section className="cta">
        <div className="wrap">
            <div>
                <h2>{heading}</h2>
                <p>{text}</p>
            </div>
            <div className="cta-side">
                <Link className="btn btn-primary" to="/contact/">Get a Free Estimate</Link>
                <a className="cta-phone" href={company.phoneHref}>{company.phone}</a>
                <span>{company.hours}</span>
            </div>
        </div>
    </section>
);

const ServicesMenu = () => (
    <div className="mega-grid">
        {serviceGroups.map((group) => (
            <div key={group.title}>
                <p className="mega-title">{group.title}</p>
                <ul>{group.links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
            </div>
        ))}
    </div>
);

const AreasMenu = () => (
    <ul className="mega-areas">
        {countyLinks.map(([label, to, cities]) => (
            <li key={to}><Link to={to}>{label}</Link><span>{cities}</span></li>
        ))}
    </ul>
);

const GuidesMenu = () => (
    <ul className="mega-guides">{guideLinks.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
);

const nav = [
    { label: 'Services', to: '/services/', Menu: ServicesMenu, all: 'All services' },
    { label: 'Service Areas', to: '/areas-we-serve/', Menu: AreasMenu, all: 'All service areas' },
    { label: 'Cost Guides', to: '/guides/remodeling-cost-tampa-bay/', Menu: GuidesMenu, all: 'What affects remodeling cost' },
    { label: 'Financing', to: '/financing/' },
    { label: 'About', to: '/about/' },
    { label: 'Contact', to: '/contact/' },
];

const DesktopNav = () => {
    const [open, setOpen] = useState(null);
    const { pathname } = useLocation();
    useEffect(() => setOpen(null), [pathname]);
    return (
        <nav className="nav" aria-label="Main" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(null); }}>
            {nav.map((item) => {
                const panelId = `menu-${item.label.toLowerCase().replace(/\s/g, '-')}`;
                const isOpen = open === item.label;
                return (
                    <div
                        key={item.to}
                        className={`nav-item ${isOpen ? 'open' : ''}`}
                        onPointerEnter={(event) => { if (item.Menu && event.pointerType === 'mouse') setOpen(item.label); }}
                        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpen(null); }}
                        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}
                    >
                        <NavLink to={item.to} className={({ isActive }) => (isActive ? 'on' : undefined)}>{item.label}</NavLink>
                        {item.Menu ? (
                            <>
                                <button type="button" aria-label={`${item.label} menu`} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : item.label)}>
                                    <ChevronDown aria-hidden="true" />
                                </button>
                                <div className="mega" id={panelId}>
                                    <div className="wrap">
                                        <item.Menu />
                                        <Link className="text-link" to={item.to}>{item.all}</Link>
                                    </div>
                                </div>
                            </>
                        ) : null}
                    </div>
                );
            })}
        </nav>
    );
};

const Header = () => {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();
    const burger = useRef(null);
    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        if (!open) return undefined;
        const onKey = (event) => {
            if (event.key !== 'Escape') return;
            setOpen(false);
            burger.current?.focus();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open]);
    return (
        <>
            <div className="util">
                <div className="wrap">
                    <span>Florida Certified General Contractor <a href={LICENSE_URL}>{company.licenseNumber}</a></span>
                    <span>{company.hours}</span>
                    <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
            </div>
            <header className="hdr">
                <div className="wrap">
                    <Link className="logo" to="/" aria-label="Brothers Remodelers home">
                        <img src={logoUrl} alt="Brothers Remodelers" width="105" height="68" />
                    </Link>
                    <DesktopNav />
                    <div className="hdr-cta">
                        <a className="hdr-phone" href={company.phoneHref}>{company.phone}</a>
                        <Link className="btn btn-primary btn-sm" to="/quote/">Free Estimate</Link>
                        <button ref={burger} type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>
                            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                        </button>
                    </div>
                </div>
                <nav className="mnav" id="mobile-menu" aria-label="Mobile" hidden={!open}>
                    {nav.map((item) => (item.Menu ? (
                        <details key={item.to}>
                            <summary>{item.label}<ChevronDown aria-hidden="true" /></summary>
                            <item.Menu />
                            <Link className="text-link" to={item.to}>{item.all}</Link>
                        </details>
                    ) : <Link key={item.to} className="mnav-link" to={item.to}>{item.label}</Link>))}
                    <a className="mnav-link" href={company.phoneHref}>Call {company.phone}</a>
                </nav>
            </header>
        </>
    );
};

const footerServices = [
    ['Kitchen Remodeling', '/services/kitchen-remodeling/'],
    ['Bathroom Remodeling', '/services/bathroom-remodeling/'],
    ['Home Additions', '/services/home-additions/'],
    ['Whole-Home Remodeling', '/services/whole-home-remodeling/'],
    ['Cabinet Refacing', '/services/cabinet-refacing/'],
    ['Hurricane Impact Window Installation', '/services/windows/impact-windows/'],
    ['Concrete', '/services/concrete-foundations/'],
    ['General Contracting', '/services/general-contracting/'],
    ['All Services', '/services/'],
];

const footerCompany = [
    ['About', '/about/'],
    ['Our Process', '/process/'],
    ['Safety and Insurance', '/safety/'],
    ['Financing', '/financing/'],
    ['Careers', '/careers/'],
    ['FAQ', '/faq/'],
    ['Contact', '/contact/'],
    ['Request a Quote', '/quote/'],
];

const LinkList = ({ title, links, className }) => (
    <div className={className}>
        <p className="ftr-label">{title}</p>
        <ul>{links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
    </div>
);

const Footer = () => (
    <footer className="ftr">
        <div className="wrap ftr-top">
            <div className="ftr-id">
                <Link className="ftr-logo" to="/" aria-label="Brothers Remodelers home"><img src={logoOnDarkUrl} alt="Brothers Remodelers" width="118" height="76" /></Link>
                <address>{company.streetAddress}<br />{company.addressLocality}, {company.addressRegion} {company.postalCode}</address>
                <a className="ftr-phone" href={company.phoneHref}>{company.phone}</a>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <span>{company.hours}</span>
            </div>
            <LinkList title="Services" links={footerServices} />
            <LinkList title="Cost guides" links={guideLinks} className="ftr-guides" />
            <LinkList title="Counties" links={countyLinks} />
            <LinkList title="Company" links={footerCompany} />
        </div>
        <div className="ftr-bot">
            <div className="wrap">
                <span>© {new Date().getFullYear()} {legalName} d/b/a {company.name}. Florida Certified General Contractor <a href={LICENSE_URL}>{company.licenseNumber}</a>. Financing subject to credit approval.</span>
                <span className="ftr-legal"><Link to="/privacy/">Privacy</Link><Link to="/terms/">Terms</Link></span>
            </div>
        </div>
    </footer>
);

const MobileBar = () => (
    <div className="mbar">
        <a className="btn btn-line" href={company.phoneHref}><Phone aria-hidden="true" /> Call</a>
        <Link className="btn btn-primary" to="/quote/">Get a Quote</Link>
    </div>
);

const SiteLayout = ({ children }) => (
    <>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
    </>
);

export default SiteLayout;
