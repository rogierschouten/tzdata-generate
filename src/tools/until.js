// Copyright © 2016 Rogier Schouten <https://github.com/rogierschouten">

// Converts the UNTIL column of tz database Zone lines to UTC, the way outzone() in zic.c does it.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function indexOfName(names, name) {
    const result = names.indexOf(name.slice(0, 3));
    if (result === -1) {
        throw new Error(`unknown month or weekday "${name}"`);
    }
    return result;
}

/**
 * Day of the month for an ON column; can be outside of the month, e.g. "Sat>=30"
 * @param year full year
 * @param month 0-11
 * @param on "15", "lastSun", "Sun>=8" or "Sun<=25"
 */
function dayOfMonth(year, month, on) {
    if (/^\d+$/.test(on)) {
        return parseInt(on, 10);
    }
    const match = on.match(/^(?:last([A-Z][a-z]+)|([A-Z][a-z]+)([<>])=(\d+))$/);
    if (!match) {
        throw new Error(`cannot parse day "${on}"`);
    }
    const weekday = indexOfName(DAYS, match[1] || match[2]);
    const forward = match[3] === ">";
    // "last" searches backward from the last day of the month
    const start = match[1] ? new Date(Date.UTC(year, month + 1, 0)).getUTCDate() : parseInt(match[4], 10);
    const startWeekday = new Date(Date.UTC(year, month, start)).getUTCDay();
    return forward
        ? start + (weekday - startWeekday + 7) % 7
        : start - (startWeekday - weekday + 7) % 7;
}

/**
 * Unix milliseconds of a date and time as written in the source, without any offset applied
 * @param time [hours, minutes, seconds, suffix], hours can be 24 or more
 */
function toMillis(year, monthName, on, time) {
    const month = indexOfName(MONTHS, monthName);
    return Date.UTC(year, month, dayOfMonth(year, month, on), time[0], time[1], time[2]);
}

/**
 * Milliseconds to subtract from a source time to get UTC
 */
function utcOffset(suffix, stdoff, save) {
    switch (suffix || "w") {
        case "u":
        case "g":
        case "z": return 0;
        case "s": return stdoff;
        case "w": return stdoff + save;
        default: throw new Error(`unknown time suffix "${suffix}"`);
    }
}

function minutesToMillis(minutes) {
    return Math.round(minutes * 60000); // offsets have whole seconds, but fractional minutes are inexact
}

/**
 * Fixed DST save in milliseconds for a RULES column, or null if the column has a rule name
 */
function fixedSave(ruleColumn) {
    if (ruleColumn === "-") {
        return 0;
    }
    const match = ruleColumn.match(/^(-?)(\d+)(?::(\d+))?(?::(\d+))?$/);
    if (!match) {
        return null;
    }
    const seconds = parseInt(match[2], 10) * 3600 + parseInt(match[3] || "0", 10) * 60 + parseInt(match[4] || "0", 10);
    return (match[1] ? -1 : 1) * seconds * 1000;
}

function ruleAppliesTo(rule, year) {
    const [from, to] = rule;
    return from <= year && (to === "max" || year <= (to === "only" ? from : to));
}

/**
 * Convert UNTIL to UTC
 * @param until { year, month, on, time }: UNTIL as written, with month "Jan".."Dec" and
 *              time [hours, minutes, seconds, suffix]
 * @param offset first column of the zone entry: minutes with inverted sign, so -180 is UTC+3
 * @param ruleColumn RULES column: "-", a fixed save like "1:00", or a rule name
 * @param rules rules by name, as parsed by date.js; must include the rules of all tz files
 * @returns unix milliseconds
 */
function untilToUtc(until, offset, ruleColumn, rules) {
    const stdoff = minutesToMillis(-offset);
    const local = toMillis(until.year, until.month, until.on, until.time);
    const untilWithSave = (save) => local - utcOffset(until.time[3], stdoff, save);

    const fixed = fixedSave(ruleColumn);
    if (fixed !== null) {
        return untilWithSave(fixed);
    }
    if (!Object.hasOwn(rules, ruleColumn)) {
        throw new Error(`rule "${ruleColumn}" not found`);
    }

    const ruleSet = rules[ruleColumn];
    let save = 0;
    for (let year = Math.min(...ruleSet.map((rule) => rule[0])); year <= until.year; ++year) {
        const todo = ruleSet
            .filter((rule) => ruleAppliesTo(rule, year))
            .map((rule) => ({
                local: toMillis(year, rule[3], rule[4], rule[5]),
                suffix: rule[5][3],
                save: minutesToMillis(rule[6])
            }));
        while (todo.length > 0) {
            // the save in effect can change which rule comes first, so look for the first one every time
            const at = todo.map((t) => t.local - utcOffset(t.suffix, stdoff, save));
            const first = at.indexOf(Math.min(...at));
            if (at[first] >= untilWithSave(save)) {
                return untilWithSave(save);
            }
            save = todo[first].save;
            todo.splice(first, 1);
        }
    }
    return untilWithSave(save);
}

module.exports = { untilToUtc };
