import React from 'react';

// A single, non-interactive star chart. Reuse the same vector etchings at every size.
export const ArenaArt = React.memo(function ArenaArt() {
    return <svg aria-hidden="true" focusable="false" className="arena-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
            <pattern id="stars" width="283" height="231" patternUnits="userSpaceOnUse">
                {Array.from({length:52},(_,i)=><circle key={i} cx={((i+7)**3*71)%283} cy={((i+11)**2*43)%229}
                    r={i%9===0?1.1:.65} opacity={.18+(i%5)*.11} fill={i%7===0?'#ffdea5':'#b6eaff'}/>)}
                <path fill="#cef8ff" d="M80 70l.7 4 4 .8-4 .7-.7 4-.7-4-4-.7 4-.8Z"/>
            </pattern>
            <linearGradient id="streak">
                <stop stopColor="#2f90fe" stopOpacity="0"/><stop offset=".67" stopColor="#439fff"/><stop offset=".88" stopColor="#c0f6ff"/><stop offset="1" stopColor="#0870ff" stopOpacity="0"/>
            </linearGradient>
            <g id="orbital-wing" fill="none">
                <g stroke="#65bfff" strokeWidth=".8">
                    <circle r="682" opacity=".22" strokeDasharray="1 6" strokeWidth="4"/>
                    <circle r="694" opacity=".24"/>
                    <circle r="710" opacity=".18" strokeDasharray="180 16 20 64"/>
                    <circle r="766" opacity=".24"/>
                    <circle r="846" opacity=".12"/>
                </g>
                {Array.from({length:24},(_,i)=><g key={i} transform={'rotate('+(i*15)+')'}>
                    <path stroke="#7bd6ff" opacity=".4" d="M0 -683V-716M-6 -698L0 -710 6 -698 0 -686Z"/>
                    <path fill="#7bd6ff" opacity=".6" d="M-2 -699L0 -705 2 -699 0 -693Z"/>
                </g>)}
            </g>
            <g id="light-stream" fill="url(#streak)">
                <path d="M0 0 485 -1 520 0 470 1Z"/><path d="M70 4 460 5 375 8Z" opacity=".22"/>
                <path d="M0 -2 420 -23 360 -3Z" opacity=".08"/><path d="M350 16 565 12 515 17Z" opacity=".28"/>
            </g>
        </defs>
        <path fill="url(#stars)" d="M0 0h1600v1000H0z"/>
        <g transform="translate(800 480)"><use href="#orbital-wing"/></g>
        <g transform="rotate(-43 800 500)" opacity=".62">
            <use href="#light-stream" x="270" y="-138"/><use href="#light-stream" x="-55" y="32"/>
            <use href="#light-stream" x="520" y="-70"/><use href="#light-stream" x="834" y="1108"/>
            <use href="#light-stream" x="815" y="1050"/><use href="#light-stream" x="1044" y="905"/>
            <use href="#light-stream" x="-135" y="368"/>
        </g>
    </svg>;
});
