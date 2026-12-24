// Copyright © 2016 Rogier Schouten <https://github.com/rogierschouten">

const assert = require("node:assert");
const cp = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const PARSE = path.join(__dirname, "..", "src", "tools", "parse.js");
const DIST = path.join(__dirname, "..", "dist");
const ZONES = path.join(__dirname, "fixtures", "zones");
const RULES = path.join(__dirname, "fixtures", "rules");

const parse = (...args) => JSON.parse(cp.execFileSync(process.execPath, [PARSE, ...args], { stdio: "pipe" }).toString());
const readModule = (name) => JSON.parse(fs.readFileSync(path.join(DIST, name, "timezone-data.json"), "utf8"));

// [zone, UNTIL as written, UTC]
const CASES = [
    ["Europe/Moscow", "2014 Oct 26 2:00s, standard time", "2014-10-25T22:00Z"],
    ["Europe/Volgograd", "2020 Dec 27 2:00s, standard time", "2020-12-26T22:00Z"],
    ["Pacific/Norfolk", "2015 Oct 4 02:00s, standard time", "2015-10-03T14:30Z"],
    ["Europe/London", "1971 Oct 31 2:00u, UTC", "1971-10-31T02:00Z"],
    ["Antarctica/Casey", "2012 Feb 21 17:00u, UTC", "2012-02-21T17:00Z"],
    ["America/Goose_Bay", "2011 Nov, wall time with DST from rules", "2011-11-01T03:00Z"],
    ["Asia/Dushanbe", "1991 Sep 9 2:00s, standard time with fixed save", "1991-09-08T21:00Z"],
    ["Europe/Riga", "1989 Mar lastSun 2:00s", "1989-03-25T23:00Z"],
    ["Europe/Prague", "1947 Feb 23 2:00, wall time with negative fixed save", "1947-02-23T02:00Z"]
];
const FIXTURE_CASES = [
    ...CASES,
    ["Test/Forms", "2000 Mar Sun>=8 24:00", "2000-03-12T22:00Z"],
    ["Test/Forms", "2001 Mar Sun<=25 1:00w", "2001-03-24T23:00Z"],
    ["Test/Forms", "2002 Mar 5 1:00g", "2002-03-05T01:00Z"],
    ["Test/Forms", "2003 Mar 5 1:00z", "2003-03-05T01:00Z"],
    ["Test/Forms", "2004", "2003-12-31T22:00Z"],
    ["Test/Boundary", "1948 Sep 12 1:00, exactly at the end of DST", "1948-09-11T15:00Z"],
    ["Test/Boundary", "1949 Sep 11 0:59, one minute before the end of DST", "1949-09-10T14:59Z"]
];

function assertHasUntil(data, zone, utc) {
    const untils = data.zones[zone].map((entry) => entry[3]);
    assert.ok(untils.includes(String(Date.parse(utc))),
        `${utc} not in ${untils.map((u) => u && new Date(Number(u)).toISOString()).join(", ")}`);
}

test("UNTIL is converted to UTC with rules from another file", async (t) => {
    const data = parse(ZONES, "--rules", RULES);
    assert.deepStrictEqual(data.rules, {}, "rules of other files must not end up in the output");
    for (const [zone, until, utc] of FIXTURE_CASES) {
        await t.test(`${zone} ${until}`, () => assertHasUntil(data, zone, utc));
    }
});

test("a missing rule is an error", () => {
    assert.throws(() => parse(ZONES), /rule "[^"]+" not found/);
});

test("generated modules", async (t) => {
    const full = readModule("tzdata");
    for (const [zone, until, utc] of CASES) {
        await t.test(`tzdata: ${zone} ${until}`, () => assertHasUntil(full, zone, utc));
    }
    for (const name of fs.readdirSync(DIST)) {
        await t.test(name, () => {
            const data = readModule(name);
            assert.strictEqual(data.untilUtc, true);
            assert.deepStrictEqual(require(path.join(DIST, name, `${name}.js`)), data, "bundle differs from JSON");
            for (const [zone, entries] of Object.entries(data.zones)) {
                assert.deepStrictEqual(entries, full.zones[zone], `${zone} differs from the tzdata module`);
                if (Array.isArray(entries)) {
                    entries.forEach((entry, i) => {
                        assert.strictEqual(entry.length, 4);
                        if (i === entries.length - 1) {
                            assert.strictEqual(entry[3], null);
                        } else {
                            assert.match(entry[3], /^-?\d+$/);
                        }
                    });
                }
            }
        });
    }
});
