// Copyright © 2016 Rogier Schouten <https://github.com/rogierschouten">

const fs = require("fs");
const path = require("path");

// remove the generated data files from each module directory
const distDir = path.join(__dirname, "..", "dist");
fs.readdirSync(distDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).forEach((dir) => {
    const dirPath = path.join(distDir, dir.name);
    fs.readdirSync(dirPath).forEach((file) => {
        if (file === "timezone-data.json" || /^tzdata.*\.js$/.test(file)) {
            fs.rmSync(path.join(dirPath, file));
        }
    });
});
