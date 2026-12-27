# Roamstamps

How much of your city have you explored?

[Open Roamstamps](https://s3thu76.github.io/roamstamps/) · [New York](https://s3thu76.github.io/roamstamps/?city=nyc) · [Singapore](https://s3thu76.github.io/roamstamps/?city=sg)

![An illustrated neighborhood passport with a map of New York](./neighborhoods.png)

Select a city, stamp a neighborhood, and optionally add what brought you there. After three stamps, Insights shows your explorer style and suggests somewhere new. The Passport tab collects badges across cities and lets you share a scorecard.

## Maps and insights

The built-in atlas contains 155 maps and 11,200 places. Depending on the city, a stamp may represent a neighborhood, borough, ward, or other district. Coverage measures the share of listed places stamped. Each place counts once.

Other cities can use online neighborhood pins, nearby localities, or manually added pins. Area themes are editorial descriptions available for selected cities. Your activity tags are recorded separately. The optional venue comparison samples named places near approximate area centers.

## Privacy and backups

Your stamps are saved in your browser. Location access is optional. Requests for additional maps use tiles near the city center. The optional venue comparison requests map tiles near selected areas, which can reveal those areas to the tile provider.

Moving between domains, browsers or devices creates a separate passport. Use **Export passport** and **Import passport** in the menu to transfer your stamps.

## Running the project

Open `index.html` in a modern browser or serve the repository root with any static web server. No build step or API key is required. Use HTTPS or localhost for location features.

The interface uses HTML, CSS, JavaScript and SVG. The files under `data/` contain the simplified map outlines and place directory. The share card is drawn locally using Canvas.

## Credits

See **Map sources** in the app for the current city's source, attribution and license information. Sources include [Click That ’Hood](https://github.com/codeforgermany/click_that_hood), [DataMeet India](https://github.com/datameet/Municipal_Spatial_Data), [URA Singapore](https://data.gov.sg/), [Data of Japan](https://github.com/dataofjapan/land), and [GeoNames](https://www.geonames.org/). Online maps use [OpenFreeMap](https://openfreemap.org/), [OpenMapTiles](https://openmaptiles.org/) and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). DM Sans and Fraunces are distributed under the SIL Open Font License.
