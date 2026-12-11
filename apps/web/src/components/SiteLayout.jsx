import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { company, logoOnDarkUrl, logoUrl } from '@/data/site';
import LcpImage from '@/components/LcpImage';
import { imageSources } from '@/lib/images';

const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
        <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
    </svg>
);

const nav = [
    { label: 'Services', to: '/services/' },
    { label: 'Service Areas', to: '/areas-we-serve/' },
    { label: 'Financing', to: '/financing/' },
    { label: 'About', to: '/about/' },
    { label: 'Contact', to: '/contact/' },
    { label: 'Quote', to: '/quote/' },
];

export const Logo = () => (
    <Link className="logo" to="/" aria-label="Brothers Remodelers home">
        <img src={logoUrl} alt="Brothers Remodelers" width="105" height="68" />
    </Link>
);

export const Eyebrow = ({ children, className = '' }) => (
    <div className={`eyebrow ${className}`}><span>{children}</span></div>
);

export const Section = ({ children, className = '', id }) => {
    const navy = /ink|bg-\[hsl\(var\(--ink\)\)\]|bg-navy/.test(className);
    const paper = /neutral-50|bg-paper|bg-\[#f7f4ee\]/.test(className);
    return (
        <section id={id} className={`sec ${navy ? 'bg-navy' : ''} ${paper ? 'bg-paper' : ''} legacy-page`}>
            <div className="wrap">{children}</div>
        </section>
    );
};

export const PageHero = ({ title, subtitle, image, crumbs = [], imageAlt = '', afterTitle = null }) => (
    <section className={`phero ${image ? '' : 'plain'}`}>
        {image ? <LcpImage src={image} alt={imageAlt || title} fetchPriority="high" decoding="sync" width="1440" height="640" /> : null}
        <div className="wrap">
            <div className="crumbs">
                <Link to="/">Home</Link>
                {crumbs.map((crumb) => (
                    <React.Fragment key={crumb.label}>
                        <span>/</span>
                        {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
                    </React.Fragment>
                ))}
            </div>
            <h1>{title}</h1>
            {afterTitle}
            {subtitle ? <p className="lead">{subtitle}</p> : null}
        </div>
    </section>
);

export const CtaBand = ({ heading = 'Tell us what you want built.' }) => (
    <section className="cta">
        <img {...imageSources('/images/construction-site.webp')} alt="" />
        <div className="wrap">
            <div>
                <Eyebrow>Free estimate</Eyebrow>
                <h2>{heading}</h2>
            </div>
            <div className="cta-side">
                <a className="ph" href={company.phoneHref}>{company.phone}</a>
                <span className="small">{company.hours} · Tampa office, {company.streetAddress}</span>
                <div className="btns" style={{ width: '100%' }}>
                    <Link className="btn btn-primary" to="/contact/">Get a Free Estimate</Link>
                </div>
            </div>
        </div>
    </section>
);

const Header = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    React.useEffect(() => setOpen(false), [location.pathname]);
    return (
        <>
            <div className="util">
                <div className="wrap">
                    <div>Florida Certified General Contractor <b>{company.licenseNumber}</b><span className="sep" />Serving Hillsborough, Pinellas, Pasco, Manatee &amp; Sarasota</div>
                    <div>{company.hours}<span className="sep" /><a href={`mailto:${company.email}`}>{company.email}</a></div>
                </div>
            </div>
            <header className="hdr">
                <div className="wrap">
                    <Logo />
                    <nav className="nav">
                        {nav.map((item) => (
                            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'on' : undefined)}>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="hdr-cta">
                        <a className="hdr-phone" href={company.phoneHref}><small>Call us</small>{company.phone}</a>
                        <Link className="btn btn-primary btn-sm" to="/contact/">Get Estimate</Link>
                        <button type="button" className="icon-btn burger" aria-label="Menu" onClick={() => setOpen((value) => !value)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
                        </button>
                    </div>
                </div>
                <nav className="mnav" aria-label="Mobile" hidden={!open}>
                    <Link className="mnav-logo" to="/" aria-label="Brothers Remodelers home">
                        <img src={logoOnDarkUrl} alt="" width="62" height="40" />
                    </Link>
                    {nav.map((item) => (
                        <Link key={item.to} to={item.to.endsWith('/') ? item.to : `${item.to}/`}>{item.label}</Link>
                    ))}
                </nav>
            </header>
        </>
    );
};

const Footer = () => (
    <footer className="ftr">
        <div className="wrap ftr-top">
            <div>
                <Link className="ftr-logo" to="/" aria-label="Brothers Remodelers home"><img src={logoOnDarkUrl} alt="Brothers Remodelers" width="118" height="76" /></Link>
                <p>Brothers Remodelers, a d/b/a of Republic Renovations Inc · FL Certified General Contractor #<a href="https://www.myfloridalicense.com/portalsearches/VerifyLicensee/LicenseDetail?ID=1C3E502F9E8BF71B16D232BF63A31C8C" style={{ color: '#fff', borderBottom: '1px solid rgba(255,255,255,.35)' }}>{company.licenseNumber}</a> (Qualified by Daniel Alejandro Cardenas Romero) · 13542 N Florida Ave, Tampa, FL 33613</p>
            </div>
            <div>
                <p className="ftr-label">Services</p>
                <ul>
                    <li><Link to="/services/kitchen-remodeling/">Kitchen Remodeling</Link></li>
                    <li><Link to="/services/bathroom-remodeling/">Bathroom Remodeling</Link></li>
                    <li><Link to="/services/home-additions/">Home Additions</Link></li>
                    <li><Link to="/services/whole-home-remodeling/">Whole-Home Remodeling</Link></li>
                    <li><Link to="/services/cabinet-refacing/">Cabinet Refacing</Link></li>
                    <li><Link to="/services/windows/impact-windows/">Hurricane Impact Window Installation</Link></li>
                    <li><Link to="/services/concrete-foundations/">Concrete</Link></li>
                    <li><Link to="/services/general-contracting/">General Contracting</Link></li>
                </ul>
            </div>
            <div>
                <p className="ftr-label">Counties</p>
                <ul>
                    <li><Link to="/areas-we-serve/hillsborough/">Hillsborough</Link></li>
                    <li><Link to="/areas-we-serve/pinellas/">Pinellas</Link></li>
                    <li><Link to="/areas-we-serve/pasco/">Pasco</Link></li>
                    <li><Link to="/areas-we-serve/manatee/">Manatee</Link></li>
                    <li><Link to="/areas-we-serve/sarasota/">Sarasota</Link></li>
                </ul>
            </div>
            <div>
                <p className="ftr-label">Company</p>
                <ul>
                    <li><Link to="/about/">About</Link></li>
                    <li><Link to="/financing/">Financing</Link></li>
                    <li><Link to="/contact/">Contact</Link></li>
                    <li><Link to="/quote/">Request a Quote</Link></li>
                    <li><Link to="/guides/kitchen-remodel-cost/">Kitchen Remodel Cost</Link></li>
                    <li><Link to="/guides/bathroom-remodel-cost/">Bathroom Remodel Cost</Link></li>
                    <li><Link to="/guides/tankless-water-heater-cost-florida/">Tankless Water Heater Cost</Link></li>
                    <li><Link to="/guides/water-heater-replacement-cost-florida/">Water Heater Replacement Cost</Link></li>
                    <li><Link to="/guides/window-replacement-cost-florida/">Window Replacement Cost</Link></li>
                    <li><Link to="/guides/garage-door-replacement-cost-florida/">Garage Door Replacement Cost</Link></li>
                    <li><Link to="/guides/foundation-repair-cost-florida/">Foundation Repair Cost</Link></li>
                    <li><Link to="/guides/inground-pool-cost-florida/">Inground Pool Cost</Link></li>
                    <li><Link to="/guides/whole-house-generator-cost-florida/">Whole-House Generator Cost</Link></li>
                </ul>
            </div>
            <div>
                <p className="ftr-label">Tampa Office</p>
                <address>13542 N Florida Ave<br />Tampa, FL 33613</address>
                <a className="ph" href={company.phoneHref}>{company.phone}</a>
                <a href={`mailto:${company.email}`}>{company.email}</a><br />Mon–Sat, 7:00am–6:00pm
            </div>
        </div>
        <div className="ftr-bot">
            <div className="wrap">
                <span>© {new Date().getFullYear()} Republic Renovations Inc d/b/a Brothers Remodelers. All rights reserved.</span>
                <span>FL License {company.licenseNumber} · Financing subject to credit approval</span>
            </div>
        </div>
    </footer>
);

const MobileBar = () => (
    <div className="mbar">
        <a className="btn btn-line" href={company.phoneHref}><PhoneIcon /> Call</a>
        <Link className="btn btn-primary" to="/quote/">Get a Quote</Link>
    </div>
);

const SiteLayout = ({ children }) => (
    <>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBar />
    </>
);

export default SiteLayout;
