import { hubTradeCopy } from '@/data/hubTradeCopy';

export const TradeCopy = ({ slug }) => {
    const copy = hubTradeCopy[slug];
    if (!copy) return null;
    return (
        <>
            <h3 className="font-display mt-12 text-2xl font-bold uppercase">Permits and inspections</h3>
            <div className="mt-3 space-y-4 leading-relaxed text-neutral-600">
                {copy.permit.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
            <h3 className="font-display mt-12 text-2xl font-bold uppercase">How this job is paid</h3>
            <div className="mt-3 space-y-4 leading-relaxed text-neutral-600">
                {copy.pay.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                <p>Financing: Service Finance, Ygrene, Renew Financial, GreenSky.</p>
            </div>
        </>
    );
};
