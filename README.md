# Roamstamps

How much of your city have you explored?

[Open Roamstamps](https://s3thu76.github.io/roamstamps/) · [New York](https://s3thu76.github.io/roamstamps/?city=nyc) · [Singapore](https://s3thu76.github.io/roamstamps/?city=sg)

![An illustrated neighborhood passport with a map of New York](./neighborhoods.png)

Choose a city or tap **Use my location**. Tap a shape or a place name to stamp it. A second tap lets you edit the optional reason or remove the stamp.

## What to try

- **Layers** changes the map. Reveal lights up each new stamp. Area types colors places by their strongest theme where data is available.
- **Insights** shows your explorer style after three stamps. Compare the mix of areas you’ve seen with the city, see what’s missing or compare two destinations. Reasons you enter count separately from area types.
- **Plan a day** suggests up to three unstamped places near one another. Distances are measured in straight lines between approximate centers. You can open the stops in Google Maps to check directions.
- **Passport** brings together your stamps and badges. Paste a friend’s personal map link to see your overlap and which places only one of you has seen.
- **Share card** makes a portrait or square PNG. Highlighting stamped areas is optional. A city link opens the map without including your visits.

## How the maps work

There are 155 built-in city maps with 11,200 places in their classic editions. Depending on the city, a place may be a neighborhood, borough, ward or other district. Cities outside the atlas can use online pins, nearby localities or pins you add. The directory contains 34,043 location records. Boundaries, counts and map completeness vary.

New York, Singapore, London, Mumbai, Chennai, San Francisco, Los Angeles, Chicago and Durham also have local guides. The guides have 1,204 places between them. Some have approximate borders, especially London, Mumbai, Chennai and Durham. They are for exploring. Use local sources to check official boundaries.

If you already have stamps from the first version, that city keeps its classic map. Switch editions under **Layers**. Exact place names carry across editions. The passport keeps your other stamps on their original map. Changing maps never converts a single ward stamp into several neighborhood visits.

### How to read your results

Each stamp counts once. A guide assigns at most one theme to each place, based on how its mix of mapped venues differs from that city’s mix. Some labels are curated. The comparison uses classified places as its denominator. Classic maps may have multiple editorial tags per area.

The visitor index averages the city percentile ranks of your rated places. Attractions and accommodation are compared with everyday services, with low counts smoothed toward the city average. The index is an estimate of the kinds of places on the map. Measuring visitor traffic or residency would require different data.

The explorer score awards up to 65 points for coverage, 25 for regions reached and 10 for the first ten stamps. The coverage component uses the square root of the share stamped. Small maps use the available number of places.

## Privacy and backups

Stamps live in this browser. **Export passport** and **Import passport** in Settings let you move your saved visits to a different browser or device. A downloaded HTML file and the website have separate storage. Keep backups private.

A personal map link is optional. Anyone with it can decode the selected areas in the chosen built-in map edition. It is a fixed snapshot and cannot be revoked. The selection is in the URL fragment. It excludes dates, reasons, custom pins and GPS coordinates. A comparison does not add anyone’s stamps to your passport. Future data updates should preserve v2 area order or use a new snapshot format.

Location access is optional. City lookup uses your device. Loading additional maps requests tiles near a city center. Optional venue checks request map tiles near your selected areas. Opening directions sends the chosen stops to Google Maps.

## Running the project

Open `index.html` in a modern browser or serve the repository root with any static web server. No build step or API key is required. Use HTTPS or localhost for location features.

The interface uses HTML, CSS, JavaScript and SVG. The files under `data/` contain the simplified map outlines and place directory. The share card is drawn locally using Canvas.

## Credits

See **Map sources** in the app for the current city's source, attribution and license information. Sources include [Click That ’Hood](https://github.com/codeforgermany/click_that_hood), [DataMeet India](https://github.com/datameet/Municipal_Spatial_Data), [URA Singapore](https://data.gov.sg/), [Data of Japan](https://github.com/dataofjapan/land), and [GeoNames](https://www.geonames.org/). Online maps use [OpenFreeMap](https://openfreemap.org/), [OpenMapTiles](https://openmaptiles.org/) and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). DM Sans and Fraunces are distributed under the SIL Open Font License.
