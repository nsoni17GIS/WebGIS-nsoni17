Name: Nikita Soni

For CW03, I created a small trail report webpage using HTML, CSS, and JavaScript. The page adds three trail segments, shows the total distance, and builds a station report using site name, hours open, and temperature.

I used 105°F as the heat threshold because I wanted 108°F to be treated as an extreme heat condition in the report.

I also added simple styling in CSS.

Break 1: I predicted removing defer would make JavaScript run too early. It caused a "Cannot set properties of null" error because the HTML element was not ready yet.

Break 2: I predicted both buttons might work with the same id. Actually, only the first button worked because querySelector("#go") selected the first matching element.

Break 3: I predicted removing Number() might affect the calculation. There was no error, but 3 + 1 became 31 because the input value was treated as text instead of a number.