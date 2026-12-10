# COMP-3612-A3 - Node

# Overview 

A wen API hosted on Vercel for querying art data such as artists, art galleries, and paintings.\
Returned data is in JSON format.
Built using `Node.JS` and `Express`.

# API Endpoints
| API Endpoint | Description |
| ------------ | ----------- |
| [/api/paintings]() | Returns JSON for all paintings |
| [/api/painting/id]() | Returns JSON for the single painting whose id matches the provided id. |
| [/api/painting/gallery/id]() | Returns JSON for the paintings whose gallery id matches the provided gallery id. |
| [/api/painting/artist/id]() | Returns JSON for the paintings whose artist id matches the provided artist id. |
| [/api/painting/year/min/max]() | Returns all paintings whose yearOfWork field is between the two supplied values. |
| [/api/painting/title/text]() | Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive. |
| [/api/painting/color/name]() | Returns JSON for the paintings that have a color that matches the provided hex value. Each painting has a dominantColors array with the six most common colors in the painting; each of these color values comes with a property named name that contains the name for that color. This should be case insensitive. |
| [/api/artists]() | Returns JSON for all artists. |
| [/api/artists/country]() | Returns JSON for all artists from the specified country. This should be case insensitive. |
| [/api/galleries]() | Returns JSON for all galleries. |
| [/api/galleries/country]() | Returns JSON for all galleries from the specified country. This should be case insensitive. |

# Testing

- [/api/paintings](https://comp-3612-a3.vercel.app/api/paintings)
- [/api/painting/433](https://comp-3612-a3.vercel.app/api/painting/433)
- [/api/painting/43374534856](https://comp-3612-a3.vercel.app/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp-3612-a3.vercel.app/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp-3612-a3.vercel.app/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp-3612-a3.vercel.app/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp-3612-a3.vercel.app/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp-3612-a3.vercel.app/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://comp-3612-a3.vercel.app/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp-3612-a3.vercel.app/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp-3612-a3.vercel.app/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://comp-3612-a3.vercel.app/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://comp-3612-a3.vercel.app/api/painting/color/coffee)
- [/api/painting/color/kcvhvxchbkcj](https://comp-3612-a3.vercel.app/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://comp-3612-a3.vercel.app/api/artists)
- [/api/artists/Netherlands](https://comp-3612-a3.vercel.app/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp-3612-a3.vercel.app/api/artists/sdfjjsdf)
- [/api/galleries](https://comp-3612-a3.vercel.app/api/galleries)
- [/api/galleries/france](https://comp-3612-a3.vercel.app/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp-3612-a3.vercel.app/api/galleries/kcvhvxchbkcj)