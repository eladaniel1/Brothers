import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero } from '@/components/SiteLayout';
import BrandsSection from '@/components/BrandsSection';
import { Cells, FaqColumns } from '@/components/HubBlocks';
import ProjectPlanner from '@/components/ProjectPlanner';
import EstimateBand from '@/components/EstimateBand';
import TopicHubLinks from '@/components/TopicHubLinks';
import LcpImage from '@/components/LcpImage';
import { AnswerBlock, HubDepth } from '@/components/HubDepth';
import { PhotoStrip } from '@/components/ServicePhotos';
import { TradeCopy } from '@/components/TradeCopy';
import { LocalCityLinks } from '@/pages/LocalServicePage';
import { company } from '@/data/site';
import { servicePhotos } from '@/data/servicePhotos';

const HubPage = ({
    head, slug, title, crumb = title, subtitle, image, heading, intro, glance, scopeHeading, scope,
    options, processHeading, steps, costHeading, costIntro, costFactors, costOutro, florida, depth = true,
    planner, estimateText, brandsTitle, citiesBlock, topicId, related, faqs, planHeading, plan, whereHeading, where, ctaHeading,
}) => {
    const lead = servicePhotos[slug]?.lead;
    return (
        <SiteLayout>
            {head}
            <PageHero title={title} subtitle={subtitle} image={image} crumbs={[{ label: 'Services', to: '/services' }, { label: crumb }]} actions={(
                <>
                    <Link className="btn btn-primary" to="/quote/">Get a Free Estimate</Link>
                    <a className="btn btn-ghost" href={company.phoneHref}>Call {company.phone}</a>
                </>
            )} />

            <div className="hub">
                {glance ? (
                    <dl className="glance">
                        {glance.map(([term, text]) => (
                            <div key={term}>
                                <dt>{term}</dt>
                                <dd>{text}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}

                <section className="hub-intro">
                    <div className="hub-intro-copy">
                        <h2>{heading}</h2>
                        <div className="t-body space-y-4">{intro}</div>
                        <AnswerBlock slug={slug} />
                    </div>
                    {lead ? (
                        <div className="hub-intro-photo">
                            <LcpImage src={lead.src} alt={lead.alt} width={lead.w} height={lead.h} loading="lazy" decoding="async" />
                        </div>
                    ) : null}
                </section>

                <section className="sec sec-ruled">
                    <div className="wrap">
                        <h2>{scopeHeading}</h2>
                        <ul className="scope-list">
                            {scope.map((item) => (
                                <li key={item}><Check aria-hidden="true" />{item}</li>
                            ))}
                        </ul>
                        {options?.length ? (
                            <>
                                <h2 className="mt-20">Service options &amp; benefits</h2>
                                <Cells items={options} />
                            </>
                        ) : null}
                    </div>
                </section>

                {steps?.length ? (
                    <section className="sec bg-navy">
                        <div className="wrap">
                            <h2>{processHeading}</h2>
                            <Cells items={steps} numbered />
                        </div>
                    </section>
                ) : null}

                {planner ? <ProjectPlanner room={planner} heading="See what a job like yours costs" /> : <EstimateBand text={estimateText} />}

                {costFactors?.length ? (
                    <section className="sec">
                        <div className="wrap">
                            <h2>{costHeading}</h2>
                            <p className="lead mt-5">{costIntro}</p>
                            <Cells items={costFactors} />
                            {costOutro ? <p className="t-body mt-10">{costOutro}</p> : null}
                        </div>
                    </section>
                ) : null}

                <PhotoStrip slug={slug} skip={[image, lead?.src]} />

                {florida?.items?.length ? (
                    <section className="sec">
                        <div className="wrap">
                            <h2>Florida considerations</h2>
                            <p className="lead mt-5">{florida.intro}</p>
                            <Cells items={florida.items} />
                        </div>
                    </section>
                ) : null}

                <TradeCopy slug={slug} />
                {depth ? <HubDepth slug={slug} /> : null}

                <section className="sec bg-tint">
                    <div className="wrap">
                        <h2>Questions we get asked</h2>
                        <FaqColumns items={faqs} />
                    </div>
                </section>

                <section className="sec">
                    <div className="wrap hub-links">
                        <BrandsSection slug={slug} title={brandsTitle} />
                        {citiesBlock}
                        <LocalCityLinks slug={slug} />
                        <TopicHubLinks id={topicId} />
                        {related?.length ? (
                            <div>
                                <h3 className="t-h3">Related services</h3>
                                <ul className="link-fill">
                                    {related.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="link-row">{s.label}</Link></li>)}
                                </ul>
                            </div>
                        ) : null}
                        <div className="hub-pair">
                            <div>
                                <h3 className="t-h3">{planHeading}</h3>
                                <div className="t-body mt-3">{plan}</div>
                            </div>
                            {where ? (
                                <div>
                                    <h3 className="t-h3">{whereHeading}</h3>
                                    <p className="t-body mt-3">{where}</p>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </section>
            </div>
            <CtaBand heading={ctaHeading} />
        </SiteLayout>
    );
};

export default HubPage;
