const map= L.map('map').setView([33.484, -112.0740], 11);
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


L.marker([33.484, -112.0740]).addTo(map).addTo(map).bindPopup('Downtown Phoenix').openPopup();

L.circle([33.484, -112.0740], {radius:400,color:'#f1a340'}).addTo(map);
L.polyline([[33.484, -112.0740],[33.500, -112.0740]], {weight:4}).addTo(map);
L.polygon([[33.484, -112.0740],[33.500, -112.0740],[33.500, -112.0500]], {fillOpacity:0.2}).addTo(map);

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

map.on("click", e=> console.log(e.latlng.lat.toFixed(5),e.latlng.lng.toFixed(5)));
map.on("moveend",()=>console.log("zoom",map.getZoom()));

// Load the cooling center GeoJSON data from the data folder and display the locations on the Leaflet map.
const sites = L.geoJSON(null);
async function start() {
    const data = await (await fetch("data/coolingcenters.geojson")).json();
    sites.addData(data);
    sites.addTo(map);
}
start();