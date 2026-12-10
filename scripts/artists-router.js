const dataProvider = require("./data-provider.js");
const responder = require("./response.js");

const artists = dataProvider.artists;

/**
 * @brief Router setup for getting all artists 
 *  
 * @param {*} app 
 */
function getAllArtists(app) {
    app.get("/api/artists", (req, resp) => {
        resp.json(artists);
    })
}

/**
 * @brief Router setup for getting artists by a specific country 
 * 
 * @param {*} app
 */
function getArtistsByCountry(app) {
    app.get("/api/artists/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matchingArtists = artists.filter( artist => {
            return artist.Nationality.toLowerCase() === country
        });
        responder.sendResponse(resp, matchingArtists, "artists");

    })
} 

module.exports = {
    getAllArtists,
    getArtistsByCountry
};