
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

This module contains all zones of IANA TZ database file 'northamerica'.



## TZ Database Version

2026f

## Use

In Node.JS, to get at the JSON data, simply do:

```javascript
var jsonData = require('tzdata-northamerica');
```

In a browser, use the bundled UMD module provided in tzdata-northamerica.js.

```
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>tzdata-northamerica example</title>
    <script src="./tzdata-northamerica.js"></script>
    <script>
        function onLoad() {
            var data = tzdataNorthamerica;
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

America/Adak, America/Anchorage, America/Bahia_Banderas, America/Barbados, America/Belize, America/Boise, America/Cambridge_Bay, America/Cancun, America/Chicago, America/Chihuahua, America/Ciudad_Juarez, America/Costa_Rica, America/Dawson, America/Dawson_Creek, America/Denver, America/Detroit, America/Edmonton, America/El_Salvador, America/Fort_Nelson, America/Glace_Bay, America/Goose_Bay, America/Grand_Turk, America/Guatemala, America/Halifax, America/Havana, America/Hermosillo, America/Indiana/Indianapolis, America/Indiana/Knox, America/Indiana/Marengo, America/Indiana/Petersburg, America/Indiana/Tell_City, America/Indiana/Vevay, America/Indiana/Vincennes, America/Indiana/Winamac, America/Inuvik, America/Iqaluit, America/Jamaica, America/Juneau, America/Kentucky/Louisville, America/Kentucky/Monticello, America/Los_Angeles, America/Managua, America/Martinique, America/Matamoros, America/Mazatlan, America/Menominee, America/Merida, America/Metlakatla, America/Mexico_City, America/Miquelon, America/Moncton, America/Monterrey, America/New_York, America/Nome, America/North_Dakota/Beulah, America/North_Dakota/Center, America/North_Dakota/New_Salem, America/Ojinaga, America/Panama, America/Phoenix, America/Port-au-Prince, America/Puerto_Rico, America/Rankin_Inlet, America/Regina, America/Resolute, America/Santo_Domingo, America/Sitka, America/St_Johns, America/Swift_Current, America/Tegucigalpa, America/Tijuana, America/Toronto, America/Vancouver, America/Whitehorse, America/Winnipeg, America/Yakutat, Atlantic/Bermuda, Pacific/Honolulu
