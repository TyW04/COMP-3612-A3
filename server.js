const express = require("express");

const app = express();

// Artists route
const artistsRouter = require("./scripts/artists-router.js");
// enable artist router functions
artistsRouter.getAllArtists(app);
artistsRouter.getArtistsByCountry(app);

// Galleries route
const galleriesRouter = require("./scripts/galleries-router.js");
// enable gallery router functions
galleriesRouter.getAllGalleries(app);
galleriesRouter.getGalleriesByCountry(app);

// Paintings route
const paintingsRouter = require("./scripts/paintings-router.js");
// enable painting router functions
paintingsRouter.getAllPaintings(app);
paintingsRouter.getPaintingByID(app);
paintingsRouter.getPaintingsByGalleryID(app);
paintingsRouter.getPaintingsByArtistID(app);
paintingsRouter.getPaintingsByYearRange(app);
paintingsRouter.getPaintingsByTitleText(app);
paintingsRouter.getPaintingsByColour(app);

// setup web API server port | use env port or 8080 
let port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log(`Server running at port=${port}`);
})

// required to work on Vercel
module.exports = app;