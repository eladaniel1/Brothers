import { hubTradeCopy } from '@/data/hubTradeCopy';

export const TradeCopy = ({ slug }) => {
    const copy = hubTradeCopy[slug];
    if (!copy) return null;
    return (
        <>
            <h3 className="t-h3 mt-12">Permits and inspections</h3>
            <div className="t-body mt-3 space-y-4">
                {copy.permit.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
            <h3 className="t-h3 mt-12">How this job is paid</h3>
            <div className="t-body mt-3 space-y-4">
                {copy.pay.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                <p>Financing: Service Finance, Ygrene, Renew Financial, GreenSky.</p>
            </div>
        </>
    );
};
