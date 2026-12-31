import React, { useEffect, useRef, useState } from 'react';
import {
    ArrowUpRight, BookOpen, Check, ChevronRight, CircleHelp, Moon, RotateCw,
    Shield, ShieldCheck, Star, Sun, Swords, X,
} from 'lucide-react';
import { useDialogFocus } from './MatchTools.jsx';
import { shieldNeeded } from './arena-state.js';

export function Crest() {
    return <svg className="arena-crest" viewBox="0 0 62 46" fill="currentColor" aria-hidden="true">
        <path d="M1 5 22 9 31 25 40 9 61 5 50 16 44 17 31 44 18 17 12 16Z"/>
        <path fill="#fff" d="M7 1 24 4 31 17 38 4 55 1 41 7 31 25 21 7Z"/>
        <path d="M8 18 17 20 23 33ZM54 18 45 20 39 33Z"/><path fill="#ffd881" d="M31 0 35 5 31 12 27 5Z"/>
    </svg>;
}

// The labels describe scenarios, not predictions of which cards will be drawn.
export function GuardForecast({ attack, defense, pg, t, compact = false }) {
    return <div className="forecast" aria-live="polite">
        <div className="forecast-title">{t.extra}</div>
        <div className="forecast-values">
            {[0, 1, 2].map(n => {
                const need = shieldNeeded(attack == null ? null : attack + n * 10000, defense, pg);
                return <div key={n} data-safe={need===0}>
                    <span>{n ? '+' + (n * 10) + 'k' : t.current}</span>
                    <output data-testid={(compact?'drawer-need-':'need-')+n}>{need == null ? '—' : need===0 ? <><Check size={13}/>{pg?'PG':t.blocked}</> : need.toLocaleString()}</output>
                </div>;
            })}
        </div>
        {!compact && <p>{attack == null ? t.shieldHint : pg ? t.pgActive : t.guardHint}</p>}
    </div>;
}

// Same absolute attack values for the summary and full guard editor.
// Includes 8k boost lines (8+8, 10+8, 13+8) and their +10k steps.
const ATTACK_PRESETS = [8,10,13,16,18,21,23,26,28,31,33,36,38,41,43].map(k => k * 1000);
export function AttackPresets({ attack, onSet, drawer=false }) {
    return <div className={drawer ? 'guard-presets power-picks' : 'power-picks'}>
        {ATTACK_PRESETS.map(power => <button type="button" key={power} data-attack={power}
            aria-pressed={attack===power} onClick={()=>onSet(power)}>{power/1000}k</button>)}
    </div>;
}

export function GuardPanel({ attack, defense, pg, t, onSet, onOpen, locked }) {
    return <section className="quick-guard" aria-label={t.quick} data-testid="quick-guard">
        <div className="arena-section-head">
            <h2><ShieldCheck/>{t.quick}</h2>
            <button type="button" data-testid="open-guard" disabled={locked} onClick={onOpen}>{t.openGuard}<ArrowUpRight size={15}/></button>
        </div>
        <div className="incoming">
            <label htmlFor="incoming-power"><Swords size={15}/>{t.opponent_atk}</label>
            <input id="incoming-power" type="text" inputMode="numeric" maxLength={10} value={attack ?? ''}
                placeholder="0" onFocus={e=>e.target.select()}
                onChange={e=>{const value=e.target.value.replace(/[, ]/g,''); if (/^\d*$/.test(value)) onSet(value==='' ? null : Number(value));}}/>
            <button type="button" onClick={()=>onSet(null)} aria-label={t.clear} disabled={attack==null}><X size={16}/></button>
        </div>
        <AttackPresets attack={attack} onSet={onSet}/>
        <div className="forecast-base"><Shield size={14}/><span>{t.vanguard} + {t.shield_value}</span><b>{defense.toLocaleString()}</b></div>
        <GuardForecast attack={attack} defense={defense} pg={pg} t={t}/>
    </section>;
}

export function AttackReadout({ t, strike, onClose }) {
    const ref=useRef(null);
    const [flipped,setFlipped]=useState(false);
    useDialogFocus(ref,onClose);
    return <div className="match-modal-backdrop arena-modal" onClick={onClose}>
        <section className="strike-view" ref={ref} role="dialog" aria-modal="true" aria-label={t.show} onClick={e=>e.stopPropagation()}>
            <div className="readout-controls">
                <button type="button" aria-pressed={flipped} onClick={()=>setFlipped(!flipped)} data-testid="flip-view"><RotateCw size={18}/>{t.rotate}</button>
                <button type="button" aria-label={t.close} onClick={onClose} data-safe-cancel><X/></button>
            </div>
            <div className="strike-value" data-flipped={flipped}>
                <span><Swords/>{strike.last?t.last:t.preview} · {strike.label}</span>
                <b style={{'--scale':Math.min(30,155/strike.power.toLocaleString().length)+'vmin'}}>{strike.power.toLocaleString()}</b>
                <span><Star fill="currentColor"/>{t.crit_full} × {strike.crit}</span>
            </div>
        </section>
    </div>;
}

export function Guide({ t, onClose }) {
    const ref=useRef(null);
    useDialogFocus(ref,onClose);
    return <div className="match-modal-backdrop arena-modal" onClick={onClose}>
        <section ref={ref} className="field-guide" role="dialog" aria-modal="true" aria-label={t.guide} onClick={e=>e.stopPropagation()}>
            <div className="match-confirm-heading"><h2><BookOpen size={20}/>{t.guide}</h2>
                <button type="button" data-safe-cancel onClick={onClose} aria-label={t.close}><X/></button></div>
            <ol>{t.battleTips.map((tip,i)=><li key={i}><b>0{i+1}</b>{tip}</li>)}</ol>
        </section>
    </div>;
}

export function TableTools({ t, onGuide }) {
    const [awake,setAwake]=useState(false), [error,setError]=useState(false);
    const lockRef=useRef(null);
    useEffect(()=>{
        if (!awake) return;
        let stopped=false, busy=false;
        const acquire=async()=>{
            if (document.visibilityState!=='visible' || busy || lockRef.current) return;
            busy=true;
            try {
                const lock=await navigator.wakeLock.request('screen');
                if (stopped) { await lock.release(); return; }
                lockRef.current=lock;
                lock.addEventListener('release',()=>{
                    if (lockRef.current!==lock) return;
                    lockRef.current=null;
                    if (!stopped && document.visibilityState==='visible') { setAwake(false); setError(true); }
                });
            } catch {
                if (!stopped) { setAwake(false); setError(true); }
            } finally { busy=false; }
        };
        acquire();
        document.addEventListener('visibilitychange',acquire);
        return ()=>{
            stopped=true;
            document.removeEventListener('visibilitychange',acquire);
            const lock=lockRef.current;
            lockRef.current=null;
            lock?.release().catch(()=>{});
        };
    },[awake]);
    return <div className="table-tools">
        <button type="button" onClick={onGuide} data-testid="field-guide"><CircleHelp size={16}/>{t.guide}<ChevronRight size={14}/></button>
        {navigator.wakeLock?.request && <button type="button" data-testid="awake" aria-pressed={awake} onClick={()=>{setError(false);setAwake(!awake);}}>
            {awake?<Sun size={16}/>:<Moon size={16}/>}{t.awake}<i/></button>}
        {error&&<small role="status">{t.awakeFail}</small>}
    </div>;
}
