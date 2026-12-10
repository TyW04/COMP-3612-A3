const dataProvider = require("./data-provider.js");
const responder = require("./response.js");

const galleries = dataProvider.galleries;

/**
 * @brief Router setup for getting all galleries 
 * 
 * @param {*} app 
 */
function getAllGalleries(app) {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });
}

/**
 * @brief Router setup for getting galleries matching a provided country
 * 
 * @param {*} app 
 */
function getGalleriesByCountry(app) {
    app.get("/api/galleries/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matchingGalleries = galleries.filter( gallery => {
            return gallery.GalleryCountry.toLowerCase() === country;
        });
        responder.sendResponse(resp, matchingGalleries, "galleries");
    })
}

module.exports = {
    getAllGalleries,
    getGalleriesByCountry
};