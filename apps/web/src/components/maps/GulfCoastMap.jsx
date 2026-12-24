import mainSvg from './gulf-map.svg?raw';
import insetSvg from './gulf-inset.svg?raw';

const key = `<div class="map-key"><span><i style="background:#D3DCEB;border:1px solid #0B1F4A"></i>Counties we serve</span><span><i style="background:#0B1F4A;border-radius:50%;box-shadow:0 0 0 2px #B71A20"></i>Tampa office</span></div>`;

const GulfCoastMap = ({ inset = true, className = '' }) => (
    <div
        className={`map-box ${inset ? '' : 'no-inset'} ${className}`}
        dangerouslySetInnerHTML={{ __html: mainSvg + (inset ? insetSvg : '') + key }}
    />
);

export default GulfCoastMap;
