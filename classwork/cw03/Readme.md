Name: Nikita Soni

For CW03, I created a small trail report webpage using HTML, CSS, and JavaScript. The page adds three trail segments, shows the total distance, and builds a station report using site name, hours open, and temperature.

I also added simple styling in CSS.

Break 1: I thought removing defer would make JavaScript run too early. It caused an error because the HTML element was not ready yet.

Break 2: I thought both buttons might work with the same id. Actually, only the first button worked because querySelector("#go") selected the first matching element.

Break 3: I thought removing Number() might affect the calculation. There was no error, but 3 + 1 became 31 because the input value was treated as text instead of a number.