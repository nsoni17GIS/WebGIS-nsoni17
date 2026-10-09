Name: Nikita Soni

For CW03, I created a small trail report webpage using HTML, CSS, and JavaScript. The page adds three trail segments, shows the total distance, and builds a station report using site name, hours open, and temperature.

I also added simple styling in CSS.

I used 105°F as the heat threshold so that 108°F would show the extreme heat message.

Break 1: I thought removing defer would make JavaScript run too early. It caused an error because JavaScript tried to find the HTML before the page finished loading.

Break 2: I thought both buttons might work with the same id. Only the first button worked because querySelector("#go") only found the first element with that id.

Break 3: I thought removing Number() would change the math. There was no error, but 3 + 1 became 31 because JavaScript read 3 as text instead of a number.