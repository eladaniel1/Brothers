import { hubTradeCopy } from '@/data/hubTradeCopy';

export const TradeCopy = ({ slug }) => {
    const copy = hubTradeCopy[slug];
    if (!copy) return null;
    return (
        <section className="sec bg-tint">
            <div className="wrap hub-articles">
                <div>
                    <h2>Permits and inspections</h2>
                    <div className="t-body cols">
                        {copy.permit.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                    </div>
                </div>
                <div>
                    <h2>How this job is paid</h2>
                    <div className="t-body cols">
                        {copy.pay.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                        <p>Financing: Service Finance, Ygrene, Renew Financial, GreenSky.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
