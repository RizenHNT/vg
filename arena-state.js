// Equality hits. Round the *remaining* difference, including intercepts, in 5k steps.
export function shieldNeeded(attack, defense, perfectGuard = false) {
    if (attack == null) return null;
    if (perfectGuard || defense > attack) return 0;
    return (Math.floor((attack - defense) / 5000) + 1) * 5000;
}

// Only live play belongs to the undo stack. Keep the user's timer, preferences,
// grade presets and previous-game backup separate. Normalized states are immutable.
const fieldKeys = [
    'units', 'energy', 'resources', 'extraCounters', 'attackCount', 'attackHistory',
    'isMultiSupportMode', 'supportSlots', 'allowBackIntercept', 'guardSlots', 'opponentPower',
];

function snapshot(state) {
    const values = Object.fromEntries(fieldKeys.map(key => [key, state[key]]));
    return {
        ...values,
        units: state.pendingTrigger?.beforeUnits ?? state.units,
        turn: state.match.turn,
        events: state.match.events,
    };
}

export function createPlayHistory(limit = 40) {
    const past = [], future = [];
    return {
        get canUndo() { return past.length > 0; },
        get canRedo() { return future.length > 0; },
        record(state, patch, kind) {
            if ('resetBackup' in patch || 'gradePresets' in patch) {
                past.length = future.length = 0;
                return;
            }
            // Selection and the first half of a critical trigger are provisional.
            // Saving a completed trigger records the field before either target.
            if (patch.pendingTrigger || !fieldKeys.some(key => key in patch)) return;
            const before = snapshot(state);
            if (!kind && fieldKeys.every(key => !(key in patch) ||
                JSON.stringify(before[key]) === JSON.stringify(patch[key]))) return;
            if (past.length >= limit) past.shift();
            past.push(before);
            future.length = 0;
        },
        step(state, redo) {
            const from = redo ? future : past;
            if (!from.length || state.pendingTrigger) return null;
            (redo ? past : future).push(snapshot(state));
            const { turn, events, ...values } = from.pop();
            return { ...values, pendingTrigger:null, match:{ ...state.match, turn, events } };
        },
    };
}
