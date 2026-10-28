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
const cities=l.geoJSON(null,{
    style: {color:"#555",weight:1,fillOpacity:0.15}
});
async function start() {
    const data = await (await fetch("data/coolingcenters.geojson")).json();
    sites.addData(data);
    const citydata = await (await fetch("data/cities.geojson")).json();
    cities.addData(citydata);
}
start();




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

function countinview() {
    const bounds = map.getBounds();
    let n = 0;

    sites.eachLayer(l => {
        if (bounds.contains(l.getLatLng())) {
            n += 1;
        }
    });
    countControl.update(n);
}
map.on("moveend", countinview);


// Second basemap
const usgs=L.tileLayer.wms(
    "https://basemap.nationalmap.gov/arcgis/services/USGSImageryOnly/MapServer/WMSServer", {
        layers: "0",
        format: "image/png",
        transparent: true,
        attribution: "USGS"
    });
const baseMaps = {"OpenStreetMap": osm, "USGS Imagery": usgs};
L.control.layers(baseMaps,null,{position:"topleft"}).addTo(map);


const layers = {cities,centers:sites};
for(const box of document.querySelectorAll("[data-layer]")){
    box.addEventListener("change",()=>{
        const layer = box.dataset.layer];
        if(box.checked)layer.addto(map);
         else map.removeLayer(layer);
    });
}
