import React from 'react';

// Two-column questions. Answers stay in the HTML, so search engines read them.
export const FaqColumns = ({ items }) => (
    <div className="qa qa-cols">
        {items.map(([q, a], i) => (
            <details key={q} open={i === 0}>
                <summary><h3>{q}</h3></summary>
                <p>{a}</p>
            </details>
        ))}
    </div>
);

// Cells that always fill the row, whatever the count.
export const Cells = ({ items, numbered = false }) => {
    const List = numbered ? 'ol' : 'ul';
    return (
        <List className={`cells ${items.length % 3 === 1 ? 'quad' : ''}`}>
            {items.map(([title, text], i) => (
                <li key={title}>
                    {numbered ? <span className="step-num">{i + 1}</span> : null}
                    <h3>{title}</h3>
                    <p>{text}</p>
                </li>
            ))}
        </List>
    );
};
