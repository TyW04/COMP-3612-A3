const dataProvider = require("./data-provider.js");
const responder = require("./response.js");

const paintings = dataProvider.paintings;

function getAllPaintings(app) {
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings);
    });
}

function getPaintingByID(app) {
    app.get("/api/painting/:id", (req, resp) => {
        const id = Number(req.params.id);
        const matchingPainting = paintings.filter( painting => {
            return painting.paintingID === id;
        });
        responder.sendResponse(resp, matchingPainting, `paintingID: ${id}`);
    })
}

function getPaintingsByGalleryID(app) {
    app.get("/api/painting/gallery/:id", (req, resp) => {
        const id = Number(req.params.id);
        const matchingPaintings = paintings.filter( painting => {
            return painting.gallery.galleryID === id;
        });
        responder.sendResponse(resp, matchingPaintings, `galleryID: ${id}`);
    });
}

function getPaintingsByArtistID(app) {
    app.get("/api/painting/artist/:id", (req, resp) => {
        const id = Number(req.params.id);
        const matchingPaintings = paintings.filter( painting => {
            return painting.artist.artistID === id;
        });
        responder.sendResponse(resp, matchingPaintings, `artistID: ${id}`);
    });
}

function getPaintingsByYearRange(app) {
    app.get("/api/painting/year/:min/:max", (req, resp) => {
        const minYear = Number(req.params.min);
        const maxYear = Number(req.params.max);
        const matchingPaintings = paintings.filter( painting => {
            return painting.yearOfWork >= minYear && painting.yearOfWork <= maxYear
        });
        responder.sendResponse(resp, matchingPaintings, `yearRange: ${minYear}-${maxYear}`);
    });
}

function getPaintingsByTitleText(app) {
    app.get("/api/painting/title/:text", (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matchingPaintings = paintings.filter( painting => {
            return painting.title.toLowerCase().includes(text);
        });
        responder.sendResponse(resp, matchingPaintings, `text searched for: ${text}`);
    });
}

/**
 * The project spec says this must take a hex value in the api route
 * "Returns JSON for the paintings that have a color that matches the provided hex value."
 * But right after that it mentions the "name" property. I went with the first instruction
 * here. If that is not correct then the fix would be to change the matching colours return to:
 *      return paintinColour.name.toLowerCase() === color
 * AND remove the .replace("#", "") on color
 */
function getPaintingsByColour(app) {
    app.get("/api/painting/color/:hex", (req, resp) => {
        const color = req.params.hex.toLowerCase().replace("#", "");
        const matchingPaintings = paintings.filter( painting => {
            // get the dominant colours array
            const paintingColours = painting.details.annotation.dominantColors;

            // find the matching colours and return the array of paintings w/ matching colours
            const matchingColours = paintingColours.some( paintingColour => {
                return paintingColour.web.toLowerCase().replace("#", "") === color;
            })
            
            return matchingColours !== false;

        });
        responder.sendResponse(resp, matchingPaintings, `colour searched for: ${color}`);
    })
}

module.exports = {
    getAllPaintings,
    getPaintingByID,
    getPaintingsByGalleryID,
    getPaintingsByArtistID,
    getPaintingsByYearRange,
    getPaintingsByTitleText,
    getPaintingsByColour
};