
## Synopsis

This is (a portion of) the [IANA TZ database](https://www.iana.org/time-zones), represented as JSON. Use this module in combination with [timezonecomplete](https://www.npmjs.com/package/timezonecomplete).
It is part of a set of similar modules:
* tzdata
* tzdata-africa
* tzdata-antarctica
* tzdata-asia
* tzdata-australasia
* tzdata-backward
* tzdata-etcetera
* tzdata-europe
* tzdata-factory
* tzdata-northamerica
* tzdata-southamerica
* tzdata-backward-utc

This module contains all zones of IANA TZ database file 'australasia'.



## TZ Database Version

2026f

## Use

In Node.JS, to get at the JSON data, simply do:

```javascript
var jsonData = require('tzdata-australasia');
```

In a browser, use the bundled UMD module provided in tzdata-australasia.js.

```
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>tzdata-australasia example</title>
    <script src="./tzdata-australasia.js"></script>
    <script>
        function onLoad() {
            var data = tzdataAustralasia;
        }
    </script>
</head>
<body onLoad="onLoad()">
</body>
</html>
```

## Data Format

`zones` maps each zone name to an array of entries, or to the name of another zone if the zone is a link. An entry has four columns, all strings:

| Column | TZ database | Value |
| --- | --- | --- |
| `entry[0]` | STDOFF | Standard offset in minutes, with inverted sign: `"-180"` is UTC+3. Can have a fraction. |
| `entry[1]` | RULES | `"-"`, a fixed DST offset such as `"1:00"`, or the name of a rule set in `rules`. |
| `entry[2]` | FORMAT | Time zone abbreviation format. |
| `entry[3]` | UNTIL | The moment at which the entry stops being valid, see below. `null` for the last entry. |

`entry[3]` is a UTC instant: a whole number of milliseconds since 1970-01-01T00:00:00Z, as a string. The entry is valid before that instant, the next entry is valid from that instant on. The offsets are already taken into account, so do not apply the standard offset or DST to it.

Data with this meaning has a top-level property `untilUtc` with value `true`, next to `version`. If the property is absent, the data was made by an older version of this module. In that data, `entry[3]` is the time as written in the TZ database (in wall clock time, standard time or UTC, without telling which) as if it were UTC, and a day such as "lastSun" is replaced by the first day of the month.

If you merge the data of several modules, check `untilUtc` for each module separately.

## License

MIT

## Zones in This Module

Antarctica/Macquarie, Australia/Adelaide, Australia/Brisbane, Australia/Broken_Hill, Australia/Darwin, Australia/Eucla, Australia/Hobart, Australia/Lindeman, Australia/Lord_Howe, Australia/Melbourne, Australia/Perth, Australia/Sydney, Pacific/Apia, Pacific/Auckland, Pacific/Bougainville, Pacific/Chatham, Pacific/Efate, Pacific/Fakaofo, Pacific/Fiji, Pacific/Gambier, Pacific/Guadalcanal, Pacific/Guam, Pacific/Kanton, Pacific/Kiritimati, Pacific/Kosrae, Pacific/Kwajalein, Pacific/Marquesas, Pacific/Nauru, Pacific/Niue, Pacific/Norfolk, Pacific/Noumea, Pacific/Pago_Pago, Pacific/Palau, Pacific/Pitcairn, Pacific/Port_Moresby, Pacific/Rarotonga, Pacific/Tahiti, Pacific/Tarawa, Pacific/Tongatapu
