
# Lab 03: Cool Corridors with JavaScript

## 1. What moved

In Lab 2, I wrote the route names, distances, shade percentages, and descriptions directly in HTML.
In Lab 3, I moved this information into the routes array in app.js.
Now JavaScript creates all five route cards automatically instead of writing each card in HTML.

## 2. Mark's Four Requests

1. **Broken card:** I used JavaScript to create the route cards automatically, so Mark does not need to edit the HTML tags.
2. **New route:** I added Rio Salado Path to the routes array, and JavaScript displays its card automatically.
3. **Travel time:** I used minutesFor() and speedFor() to calculate walking, biking, and driving times.
4. **Shade description:** I used shadeRating() to describe each route as Good shade, Patchy shade, or Little shade.

## 3. Return

I used the minutesFor() function to calculate how long a route takes.
The function uses return to send the calculated minutes back to routeCard().
If I use console.log() instead of return, the answer will only appear in the Console, and the route card will show undefined instead of the correct minutes.



## 4. Notes

### Route Descriptions

I used the original route descriptions from my Lab 2 website instead of copying the descriptions from the professor's PDF.
The instructions asked us to use our own Lab 2 route information, so I kept the original descriptions.
For Rio Salado Path, I used the description provided in Mark's email.

### CSS Changes

I noticed that the walking, biking, and driving times were not aligned at the bottom of the route cards because some descriptions were longer than others.
I used the W3Schools CSS Flexbox tutorial to understand how display: flex and flex-direction: column work.
I added margin-top: auto to keep the travel times at the bottom of each card. This makes the cards look more organized and easier to read.
Reference: https://www.w3schools.com/css/css3_flexbox.asp
