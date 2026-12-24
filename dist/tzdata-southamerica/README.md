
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

This module contains all zones of IANA TZ database file 'southamerica'.



## TZ Database Version

2026f

## Use

In Node.JS, to get at the JSON data, simply do:

```javascript
var jsonData = require('tzdata-southamerica');
```

In a browser, use the bundled UMD module provided in tzdata-southamerica.js.

```
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>tzdata-southamerica example</title>
    <script src="./tzdata-southamerica.js"></script>
    <script>
        function onLoad() {
            var data = tzdataSouthamerica;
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

America/Araguaina, America/Argentina/Buenos_Aires, America/Argentina/Catamarca, America/Argentina/Cordoba, America/Argentina/Jujuy, America/Argentina/La_Rioja, America/Argentina/Mendoza, America/Argentina/Rio_Gallegos, America/Argentina/Salta, America/Argentina/San_Juan, America/Argentina/San_Luis, America/Argentina/Tucuman, America/Argentina/Ushuaia, America/Asuncion, America/Bahia, America/Belem, America/Boa_Vista, America/Bogota, America/Campo_Grande, America/Caracas, America/Cayenne, America/Coyhaique, America/Cuiaba, America/Eirunepe, America/Fortaleza, America/Guayaquil, America/Guyana, America/La_Paz, America/Lima, America/Maceio, America/Manaus, America/Montevideo, America/Noronha, America/Paramaribo, America/Porto_Velho, America/Punta_Arenas, America/Recife, America/Rio_Branco, America/Santarem, America/Santiago, America/Sao_Paulo, Antarctica/Palmer, Atlantic/South_Georgia, Atlantic/Stanley, Pacific/Easter, Pacific/Galapagos
