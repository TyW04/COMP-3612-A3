const path = require("path");
const fs = require("fs");

function readJSON(fileName) {
    const jsonPath = path.join(__dirname, "../data", fileName);
    const jsonData = fs.readFileSync(jsonPath, "utf8");
    return JSON.parse(jsonData);
}

// create JSON objects
const artists = readJSON("artists.json");
const galleries = readJSON("galleries.json");
const paintings = readJSON("paintings-nested.json");

// export them
module.exports = {
    artists,
    galleries,
    paintings
};