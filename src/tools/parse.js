// Copyright © 2016 Rogier Schouten <https://github.com/rogierschouten">

var fs = require('fs')
var timezoneJS = require('./date')

function parse(args) {
  if (args.length < 3) {
    console.log('Usage: node parse.js zoneFile zoneFile ... zoneFile [--rules ruleFile ... ruleFile] > outputfile.json');
    console.log('Rule files are only used to convert UNTIL to UTC; without --rules, the zone files are used for that');
    return;
  }
  var _tz = timezoneJS.timezone;
  _tz.loadingScheme = _tz.loadingSchemes.MANUAL_LOAD;
  var files = args.slice(2, args.length);
  var separator = files.indexOf('--rules');
  _tz.zoneFiles = separator === -1 ? files : files.slice(0, separator);
  var ruleFiles = separator === -1 ? files : files.slice(separator + 1);

  var allRules = {};
  ruleFiles.forEach(function (ruleFile) {
    var rules = _tz.parseRules(fs.readFileSync(ruleFile, 'utf8'));
    Object.keys(rules).forEach(function (name) {
      allRules[name] = (allRules[name] || []).concat(rules[name]);
    });
  });

  for (var i = 0; i < _tz.zoneFiles.length; i++) {
    var zoneFile = _tz.zoneFiles[i];
    var zoneData = fs.readFileSync(zoneFile, 'utf8');
    _tz.parseZones(zoneData, zoneFile, allRules);
  }
  var result = {
    zones: _tz.zones,
    rules: _tz.rules
  };
  if (Object.keys(result.zones).includes("null")) {
    delete result.zones["null"];
  }
  console.log(JSON.stringify(result, function(key, value) {
    if (typeof(value) == "number") {
      return value.toString()
    }
    return value
  }));
}

parse(process.argv);
