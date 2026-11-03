// Create a Leaflet map centered on Phoenix and add the OpenStreetMap basemap.
const map= L.map('map').setView([33.484, -112.0740], 11);
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add a marker at Downtown Phoenix and automatically show its name in a popup.
L.marker([33.484, -112.0740]).addTo(map).bindPopup('Downtown Phoenix').openPopup();

// Draw a circle, line, and polygon on the map using selected coordinates.
L.circle([33.484, -112.0740], {radius:400,color:'#f1a340'}).addTo(map);
L.polyline([[33.484, -112.0740],[33.500, -112.0740]], {weight:4}).addTo(map);
L.polygon([[33.484, -112.0740],[33.500, -112.0740],[33.500, -112.0500]], {fillOpacity:0.2}).addTo(map);

// Locate Me: Finds the user's location, shows an accuracy circle on the map, and reports errors in the Console.
const locateButton=document.querySelector('#locate');
locateButton.addEventListener('click',function(){
    map.locate({setView:true, maxZoom:14});
});

map.on('locationfound',function(e){
    L.circle(e.latlng,{radius:e.accuracy/2}).addTo(map);
});
map.on('locationerror',function(e){
    console.log(e.message);
});

// Show clicked map coordinates and the zoom level in the Console.
map.on("click", e=> console.log(e.latlng.lat.toFixed(5),e.latlng.lng.toFixed(5)));
map.on("moveend",()=>console.log("zoom",map.getZoom()));

// Load and style city boundaries and control map layers using sidebar checkboxes.
const sites = L.geoJSON(null);
// Show the rail station name when hovering over its marker.
const stops = L.geoJSON(null, {
    pointToLayer: (feature, latlng) => L.marker(latlng, { icon: railIcon }),
    onEachFeature: (feature, layer) => {
        layer.bindTooltip(feature.properties.name);
    }
});
// Choose a color based on each city's population.
function getColor(pop) {
    if (pop == null) return "#cccccc";
    if (pop > 500000) return "#b30000";
    if (pop > 100000) return "#fc8d59";
    if (pop > 50000) return "#fdcc8a";
    return "#fef0d9";
}

function cityStyle(f) {
    return { fillColor: getColor(f.properties.pop_2020), color: "#555", weight: 1, fillOpacity: 0.6 };
}
const cities = L.geoJSON(null, {
    style: cityStyle,
    onEachFeature: (f, layer) =>
        layer.bindPopup(`${f.properties.name}: ${f.properties.pop_2020 ?? "population not reported"}`)
});
const centers = siteLayer("Cooling Center");
const hydration = siteLayer("Hydration Station");
const layers = { cities, centers, hydration, stops };
// Group nearby hydration stations together.
const clustered = L.markerClusterGroup();
layers.hydration = clustered;
for (const box of document.querySelectorAll("[data-layer]")) {
    box.addEventListener("change", () => {
        const layer = layers[box.dataset.layer];
        if (box.checked) layer.addTo(map); else map.removeLayer(layer);
        countInView();
    });
}
async function start() {
    const data = await (await fetch("data/coolingcenters.geojson")).json();
    centers.addData(data);
    hydration.addData(data);
    clustered.addLayer(hydration);
    centers.addTo(map);
    const cityData = await (await fetch("data/cities.geojson")).json();
    cities.addData(cityData);
    // Load the rail station locations into the stops layer.
const stopsData = await (await fetch("data/railsations.geojson")).json();
stops.addData(stopsData);
    countInView();
}
start();

// Create a box on the map to show the number of visible sites.
const CountControl = L.Control.extend({
    onAdd: function() {
        this.box = L.DomUtil.create("div", "count-box");
        this.box.textContent = "...";
        return this.box;
    },
    update: function(n) {
        this.box.textContent = `${n} sites in view`;
    }
});
const countControl = new CountControl({position: "bottomleft"}).addTo(map);

// Count the sites visible on the map and update the count box.
function countInView() {
    const bounds = map.getBounds();
    let n = 0;
    if (map.hasLayer(layers.centers)) {
    centers.eachLayer(l => {
        if (bounds.contains(l.getLatLng())) {
            n += 1;
        }
    });
}
if (map.hasLayer(layers.hydration)) {
    hydration.eachLayer(l => {
        if (bounds.contains(l.getLatLng())) {
            n += 1;
        }
    });
}
    countControl.update(n);
}
map.on("moveend", countInView);

// Add a USGS basemap and a control to switch between two basemaps.
const usgs = L.tileLayer.wms(
    "https://basemap.nationalmap.gov/arcgis/services/" +
    "USGSTopo/MapServer/WMSServer", {
        layers: "0",
        format: "image/png",
        attribution: "USGS The National Map"
    }
);
const basemaps = {"OpenStreetMap": osm, "USGS Topo": usgs};
L.control.layers(basemaps, null, {position: "topleft"}).addTo(map);

// Create different map symbols for cooling centers and hydration stations.
const waterIcon = L.icon({
    iconUrl: "Image/water.png",
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -36]
});

// Create a custom train image for rail stops.
const railIcon = L.icon({
    iconUrl: "Image/railstation.png",
    iconSize: [40, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -36]
});

const plainStyle = { radius: 6, color: "white", weight: 1, fillColor: "#008080", fillOpacity: 0.9 };
// Show location names in popups while keeping the professor's existing marker symbols.
function siteLayer(kind) {
    return L.geoJSON(null, {
        filter: f => f.properties.kind === kind,
        pointToLayer: (f, latlng) => kind === "Hydration Station"
            ? L.marker(latlng, { icon: waterIcon })
            : L.circleMarker(latlng, plainStyle),
        onEachFeature: (f, layer) => {
            const p = f.properties;
            layer.bindPopup(`<b>${p.name}<br>${p.city}<br>` +
                `Wheelchair: ${p.wheelchair ?? "not reported"}`);
            layer.on("click", e => {
                if (current) highlight(current, false);
                current = layer; highlight(layer, true);
                document.querySelector("#selected").textContent =
                    `${p.name} (${p.kind}, ${p.city})`;
                L.DomEvent.stopPropagation(e);
            });
        }
    });
}

// Highlight a selected site and clear the selection when the map is clicked.
const selectedStyle = { radius: 9, color: "#8C1D40", weight: 3,
                        fillColor: "#FFC627", fillOpacity: 1 };

const waterIconBig = L.icon({ iconUrl: "Image/water.png", iconSize: [42, 56],
                              iconAnchor: [21, 56], popupAnchor: [0, -50] });

let current = null;

function highlight(layer, on) {
    if (layer.setStyle) layer.setStyle(on ? selectedStyle : plainStyle);
    else layer.setIcon(on ? waterIconBig : waterIcon);
}

map.on("click", () => {
    if (current) highlight(current, false);
    current = null;
    document.querySelector("#selected").textContent = "Click a site.";
});



// Add a legend to explain the city population colors.
const Legend = L.Control.extend({
    onAdd: function () {
        const div = L.DomUtil.create("div", "legend");
        div.innerHTML =
            '<i style="background:#b30000"></i> over 500,000<br>' +
            '<i style="background:#fc8d59"></i> 100,000 to 500,000<br>' +
            '<i style="background:#fdcc8a"></i> 50,000 to 100,000<br>' +
            '<i style="background:#fef0d9"></i> under 50,000<br>' +
            '<i style="background:#cccccc"></i> no data';
        return div;
    }
});
new Legend({ position: "bottomright" }).addTo(map);