const passSegement = 3.2;
const bridgeSegment = 0.5;
const avenueSegemnt = 1.4;

const totalmiles = passSegement + bridgeSegment + avenueSegemnt;

document.querySelector("#total").textContent =
    "The Loop is " + totalmiles + " miles over three segments.";

console.log("total miles:", totalmiles);

// Use 105°F as the heat threshold so 108°F will trigger the extreme heat message
const HEAT_THRESHOLD = 105;

document.querySelector("#go").addEventListener("click", function () {

    const site = document.querySelector("#sites").value;
    const hours = Number(document.querySelector("#hours").value);
    const temp = Number(document.querySelector("#temp").value);

    const hoursOnHeatDay = hours + 1;

    const heat = temp >= HEAT_THRESHOLD;

    document.querySelector("#report").textContent =
        site +
        ": " +
        temp +
        "°F." +
        (heat
            ? " EXTREME HEAT, open " + hoursOnHeatDay + " hours today."
            : " Normal hours, open " + hours + " hours today.");
});