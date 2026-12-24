import React from 'react';
import QuoteForm from '@/components/QuoteForm';
import { company } from '@/data/site';

// Estimate form beside what the visitor gets and what happens next.
const EstimateBand = ({ heading = 'Get a written price', text, ...form }) => (
    <section className="sec bg-tint" id="quote">
        <div className="wrap">
            <QuoteForm
                variant="tight"
                {...form}
                aside={(
                    <>
                        <h2 className="t-h2 break-words">{heading}</h2>
                        <p className="lead mt-5 break-words">{text}</p>
                        <dl className="hub-proof">
                            <div><dt>License</dt><dd>{company.licenseNumber}</dd></div>
                            <div><dt>Workmanship warranty</dt><dd>Two years</dd></div>
                            <div><dt>Call</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
                            <div><dt>Hours</dt><dd>{company.hours}</dd></div>
                        </dl>
                        <p className="t-h4 mt-9">What happens after you send it</p>
                        <ol className="next-steps">
                            <li><span className="step-num">1</span>An estimator calls you to set a time.</li>
                            <li><span className="step-num">2</span>We measure on site and write the scope.</li>
                            <li><span className="step-num">3</span>You get a proposal with a price on each line.</li>
                            <li><span className="step-num">4</span>Any change is a written change order before the work.</li>
                        </ol>
                    </>
                )}
            />
        </div>
    </section>
);

export default EstimateBand;
