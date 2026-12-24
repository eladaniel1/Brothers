import React from 'react';
import { Link } from 'react-router-dom';
import { company } from '@/data/site';

const GetEstimateCTA = ({ heading = 'Ready to get started?', text, className = '' }) => (
    <div className={`aside-card ${className}`}>
        <h3>{heading}</h3>
        {text ? <p>{text}</p> : null}
        <Link className="btn btn-primary" to="/contact/">Get an Estimate</Link>
        <a className="aside-phone" href={company.phoneHref}>{company.phone}</a>
    </div>
);

export default GetEstimateCTA;
