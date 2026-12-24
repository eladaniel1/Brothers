import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { localCities } from '@/data/localCities';
import { areas } from '@/data/site';

const REPORT_URL = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';

// 2025 Cost vs. Value Report, Sarasota market. These are the same figures and
// project definitions the cost guides cite. Whole-home work has no matching
// project in the report, so it shows no number.
const rooms = [
    {
        id: 'kitchen',
        label: 'Kitchen',
        form: 'Kitchen',
        guide: ['Kitchen cost guide', '/guides/kitchen-remodel-cost/'],
        scopes: [
            { label: 'Refresh', hint: 'Keep the cabinet boxes', cost: '$28,579', text: 'Boxes along 30 linear feet stay. New Shaker fronts, a new range and refrigerator, laminate counters, paint and flooring.' },
            { label: 'Full remodel', hint: 'New cabinets and layout', cost: '$81,115', text: 'A new layout with 30 linear feet of semi-custom cabinets, a 3-by-5-foot island, laminate counters, appliances, lighting and flooring.' },
            { label: 'High-end remodel', hint: 'Custom cabinets and stone', cost: '$161,192', text: 'Custom cabinets, stone counters, a tile backsplash, a built-in refrigerator, a commercial-style cooktop and a wall oven.' },
        ],
    },
    {
        id: 'bathroom',
        label: 'Bathroom',
        form: 'Bathroom',
        guide: ['Bathroom cost guide', '/guides/bathroom-remodel-cost/'],
        scopes: [
            { label: 'Hall bath', hint: '5 by 7 feet, keeps a tub', cost: '$26,113', text: 'A 5-by-7-foot bathroom with a ceramic tile floor, a tub with a tile surround, a new toilet and a solid-surface vanity top.' },
            { label: 'Accessible bath', hint: 'Zero-threshold shower', cost: '$41,630', text: 'A wheelchair-accessible update of a 5-by-7-foot bathroom, including a zero-threshold shower.' },
            { label: 'Expanded primary bath', hint: 'About 100 square feet', cost: '$80,449', text: 'A small bathroom expanded to about 100 square feet, with a frameless glass shower, a freestanding tub and a custom double vanity.' },
        ],
    },
    {
        id: 'addition',
        label: 'Addition',
        form: 'Addition',
        guide: ['What affects remodeling cost', '/guides/remodeling-cost-tampa-bay/'],
        scopes: [
            { label: 'Bathroom addition', hint: 'One new bathroom', cost: '$59,424', text: 'The report’s midrange bathroom addition. Your price follows the footprint, the engineering and the finishes.' },
            { label: 'Primary suite', hint: 'Bedroom and bathroom', cost: '$165,185', text: 'The report’s midrange primary-suite addition. Your price follows the footprint, the engineering and the finishes.' },
            { label: 'Accessory dwelling', hint: 'A separate small home', cost: '$160,428', text: 'The report’s accessory dwelling unit. Utility extensions and a flood-zone floor are different scopes.' },
        ],
    },
    {
        id: 'whole-home',
        label: 'Whole home',
        form: 'Remodel',
        guide: ['What affects remodeling cost', '/guides/remodeling-cost-tampa-bay/'],
        scopes: [
            { label: 'Several rooms', hint: 'One contract, one schedule', text: 'No published average fits a job this specific. We walk every room, then price it line by line.' },
            { label: 'Whole house', hint: 'Every room and system', text: 'No published average fits a job this specific. We walk every room, then price it line by line.' },
        ],
    },
];

const cities = [...localCities].sort((a, b) => a.name.localeCompare(b.name));
const upperFirst = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const Choice = ({ on, onClick, label, hint }) => (
    <button type="button" className={on ? 'on' : undefined} aria-pressed={on} onClick={onClick}>
        <strong>{label}</strong>
        {hint ? <span>{hint}</span> : null}
    </button>
);

const ProjectPlanner = ({ room: initialRoom = 'kitchen', city: initialCity = '', heading = 'Plan your project', idPrefix = 'plan' }) => {
    const [roomId, setRoomId] = useState(initialRoom);
    const [scopeIndex, setScopeIndex] = useState(1);
    const [citySlug, setCitySlug] = useState(cities.some((c) => c.slug === initialCity) ? initialCity : '');
    const [plan, setPlan] = useState(null);

    const room = rooms.find((r) => r.id === roomId) ?? rooms[0];
    const scope = room.scopes[scopeIndex] ?? room.scopes[0];
    const city = cities.find((c) => c.slug === citySlug);

    const openForm = () => setPlan({
        key: Date.now(),
        service: room.form,
        area: areas.some((a) => a.city === city?.county) ? city.county : '',
        summary: [scope.label, city?.name].filter(Boolean).join(', '),
        title: `${room.label}: ${scope.label.toLowerCase()}${city ? ` in ${city.name}` : ''}`,
    });

    return (
        <section className="planner" id="planner">
            <div className="wrap">
                <div className="planner-head">
                    <h2>{heading}</h2>
                    <p>Pick the room, the size of the job and your city. You get a published cost figure for this coast and the office that issues your permit.</p>
                </div>
                <div className="planner-grid">
                    <div className="planner-ask">
                        <fieldset>
                            <legend>What are you remodeling?</legend>
                            <div className="planner-opts rooms">
                                {rooms.map((r) => (
                                    <Choice key={r.id} label={r.label} on={r.id === room.id} onClick={() => { setRoomId(r.id); setScopeIndex(r.scopes.length > 2 ? 1 : 0); }} />
                                ))}
                            </div>
                        </fieldset>
                        <fieldset>
                            <legend>How big is the job?</legend>
                            <div className="planner-opts">
                                {room.scopes.map((s, i) => (
                                    <Choice key={s.label} label={s.label} hint={s.hint} on={s === scope} onClick={() => setScopeIndex(i)} />
                                ))}
                            </div>
                        </fieldset>
                        <div>
                            <label htmlFor={`${idPrefix}-where`}>Where is the house?</label>
                            <select id={`${idPrefix}-where`} value={citySlug} onChange={(event) => setCitySlug(event.target.value)}>
                                <option value="">Choose your city</option>
                                {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="planner-result" aria-live="polite">
                        <p className="planner-k">{room.label}, {scope.label.toLowerCase()}</p>
                        <p className={scope.cost ? 'planner-cost' : 'planner-cost words'}>{scope.cost ?? 'Priced after a walkthrough'}</p>
                        <p>{scope.text}</p>
                        {scope.cost ? (
                            <p className="planner-src">
                                <a href={REPORT_URL}>2025 Cost vs. Value Report</a>, Sarasota market. A published average for that exact project, not our price or a quote.
                            </p>
                        ) : null}
                        <dl>
                            <div>
                                <dt>Your permit office</dt>
                                <dd>
                                    {city ? `${upperFirst(city.permitOffice)}. We file the application.` : 'Choose your city to see who reviews the job.'}
                                    {city?.permitPortalUrl ? <> <a href={city.permitPortalUrl}>Open the permit portal</a></> : null}
                                </dd>
                            </div>
                            <div>
                                <dt>What moves the price</dt>
                                <dd><Link to={room.guide[1]}>{room.guide[0]}</Link></dd>
                            </div>
                        </dl>
                        <button type="button" className="btn btn-primary" aria-expanded={Boolean(plan)} onClick={openForm}>Get my price for this</button>
                    </div>
                </div>
                {plan ? (
                    <div className="planner-form">
                        <QuoteForm
                            key={plan.key}
                            variant="tight"
                            idPrefix={idPrefix}
                            defaultService={plan.service}
                            defaultCity={plan.area}
                            sourcePage={`Project planner (${plan.summary})`}
                            aside={(
                                <>
                                    <h3 className="t-h2">{plan.title}</h3>
                                    <p className="lead mt-4">Send this and an estimator calls you to set a time to see the space. The price comes back as a written, line-item proposal.</p>
                                </>
                            )}
                        />
                    </div>
                ) : null}
            </div>
        </section>
    );
};

export default ProjectPlanner;
