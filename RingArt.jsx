import React from 'react';

// The central disc is deliberately empty. All marks live in the outer annulus,
// with a six-point compass for V and four cardinal points for R.
const radial = (count, motif, offset=0) =>
    Array.from({length: count}, (_, i) => <g key={i} transform={`rotate(${offset + i*360/count})`}>{motif}</g>);

function CrestPoints({vanguard}) {
    return radial(vanguard ? 6 : 4, <g className="ring-points">
        <path d={vanguard ? 'M-9-64 0-87 9-64 0-54Z' : 'M-6-64 0-79 6-64 0-57Z'}/>
        <path fill="currentColor" stroke="none" d={vanguard ? 'M0-87 2.6-65 0-59-2.6-65Z' : 'M0-78 2.1-65 0-60-2.1-65Z'}/>
        <path d="M-18-69-11-68-6-57M18-69 11-68 6-57" opacity=".8"/>
    </g>);
}
function Motif({skin, vanguard}) {
    const n = vanguard ? 6 : 8;
    if (skin==='forest') return radial(n, <>
        <path d="M-24-67Q-13-64 0-76 13-64 24-67M-22-56Q0-63 22-56" strokeWidth=".85" opacity=".8"/>
        <path d="M0-76Q-13-65 0-56 13-65 0-76ZM0-70V-56"/>
        <path d="M-8-60Q-9-67-20-65L-8-60M8-60Q9-67 20-65L8-60" strokeWidth=".85"/>
        <path className="ring-filled" d="M0-84 1.7-80 0-78-1.7-80Z"/>
    </>, 180/n);
    if (skin==='ember') return radial(n, <>
        <path d="M-21-60-12-58-4-68 0-83 4-68 12-58 21-60M-23-68-12-63-8-75M23-68 12-63 8-75"/>
        <path className="ring-filled" d="M0-71 5-60 0-54-5-60Z"/>
        <path d="M-18-73-12-68-18-69M18-73 12-68 18-69" opacity=".75"/>
    </>,180/n);
    return radial(n, <>
        <path d="M-23-69-19-72H-8L-4-66H9L13-71H23M-18-59-9-64H-5L-1-59H13L18-63"/>
        <path className="ring-filled" d="M-11-75H11L8-72H-8ZM-10-60H-5L-3-57H-12Z"/>
        <path d="M-14-77H18M-19-67L-15-69H-10M0-77V-70H7L12-76" opacity=".7"/>
    </>,180/n);
}

// The skin swatches and the battle field share the same engraving.
export const RingArt = React.memo(function RingArt({ skin='circuit', vanguard=true, guard=false }) {
    return <svg className={`ring-engraving seal-${skin} ${vanguard?'seal-v':'seal-r'}`} viewBox="-90 -90 180 180" preserveAspectRatio={guard ? "none" : "xMidYMid meet"} fill="none"
        aria-hidden="true" focusable="false">
        <g className="seal-orbit">
            <circle r="78" opacity=".74" strokeWidth=".85" strokeDasharray={vanguard?'63.68 18':'92.52 30'}/>
            <circle r="62" strokeDasharray="1 4.41" strokeWidth="2.7" opacity=".66"/>
            {vanguard && <circle r="84" strokeDasharray="1.2 6.13" strokeWidth="1.5" opacity=".86"/>}
        </g>
        <g>
            <circle r="69" opacity=".63" strokeWidth=".85"/>
            <circle r="55" strokeWidth="1.4" strokeDasharray={vanguard?'48.6 9':'76.4 10'} strokeDashoffset="-4.5"/>
            <circle r="51" opacity=".65" strokeWidth=".9"/>
            <Motif skin={skin} vanguard={vanguard}/>
            <CrestPoints vanguard={vanguard}/>
            {vanguard && <path strokeWidth=".95" d="M0-65 56.29 32.5H-56.29ZM0 65 56.29-32.5H-56.29Z" opacity=".6"/>}
        </g>
    </svg>;
});

export function RearMark() {
    return <svg className="rear-mark" viewBox="0 0 42 36" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M4 4H24C39 4 38 18 26 21L33 29 40 31H28L19 20H16L14 28 20 31H2L8 28 13 7ZM19 7 16.5 18H21C29 18 33 7 24 7Z"/>
        <path d="m5 10 2 2-3 2-2-2Zm33 9 2 2-3 2-2-2Z" opacity=".8"/>
    </svg>;
}
export const FieldRing = React.memo(function FieldRing({ skin, vanguard, over }) {
    return <span aria-hidden="true" className={'unit-circle '+(vanguard?'circle-vanguard':'circle-rearguard')}>
        <span className="circle-art"><RingArt skin={skin} vanguard={vanguard}/></span>
        {vanguard && <svg className="v-mark" viewBox="0 0 50 24" fill="currentColor">
            <path d="M1 3 18 5 25 17 32 5 49 3 37 9 25 24 13 9Z"/>
            <path d="M21 5 25 0 29 5 25 12Z"/>
        </svg>}
        {over && <><span className="circle-unfold"><RingArt skin={skin} vanguard={vanguard}/></span>
            <span className="circle-spectrum"/></>}
    </span>;
});
