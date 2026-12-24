// Copyright © 2016 Rogier Schouten <https://github.com/rogierschouten">

const fs = require("fs");
const handlebars = require("handlebars");
const path = require("path");

// wraps the JSON data in a UMD module, so it can be used with CommonJS, AMD, or as a browser global
const template = handlebars.compile(fs.readFileSync(path.join(__dirname, "templates", "bundle.js")).toString());

const directories = fs.readdirSync(path.join(__dirname, "..", "dist"));
directories.forEach((dir) => {
    if (dir.indexOf("tzdata") === 0) {
        const dirPath = path.join(__dirname, "..", "dist", dir);
        const jsName = dir.replace(/-(.)/g, (_, c) => c.toUpperCase());
        const json = fs.readFileSync(path.join(dirPath, "timezone-data.json")).toString();
        fs.writeFileSync(path.join(dirPath, dir + ".js"), template({ jsName, json }));
    }
});
