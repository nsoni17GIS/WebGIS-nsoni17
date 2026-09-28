# Lab 02 

## 1. What I built

I built a responsive Cool Corridors website with an index page and a map page. The site includes route information, a walk schedule, a sign-up form, map layers, and a Locate me button.

## 2. Phone test

On 'index.html', my first console reading was 916/916, showing that the page was wider than the 390-pixel phone viewport. After fixing the responsive image and table, 'index.html' showed 390/390. I also tested 'map.html', which showed 390/390 at the same phone size.

## 3. Screen reader test

Lighthouse initially gave an Accessibility score of 96 and flagged insufficient color contrast in the navigation links. I changed the navigation link color from 'var(--sun)' to 'var(--paper). After the change, the Accessibility score increased to 100.

## 4. Mark's doc

## 4. Mark's doc

I would ask Mark to include clear technical and accessibility requirements in the next site document. The users and their needs are described, but the document does not specify how those needs should be tested. For example, it could define the supported mobile viewport, responsive behavior for images and tables, minimum tap-target size, color-contrast requirements, keyboard focus visibility, and screen-reader accessibility. In this lab, Lighthouse identified a color-contrast problem that was not clear from the original requirements. Having measurable accessibility and responsive-design requirements from the beginning would make the site easier to build and test.

## AI Use

I used OpenAI ChatGPT to help me understand and fix errors during the lab. For example, F12 DevTools showed a 404 error for 'favicon.ico'. ChatGPT helped me understand that the browser was looking for a favicon file that did not exist. I added '<link rel="icon" href="data:,">' to fix the error. I also used ChatGPT to help me understand the DevTools and Lighthouse results.
