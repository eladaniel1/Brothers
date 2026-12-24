import React from 'react';
import { Link } from 'react-router-dom';

/** Ruled index of services: name and one-line summary, three across on desktop. */
const ServiceCardGrid = ({ items }) => (
    <ul className="svc-index">
        {items.map((service) => (
            <li key={service.slug}>
                <Link to={`/services/${service.slug}/`}>
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                </Link>
            </li>
        ))}
    </ul>
);

export default ServiceCardGrid;
