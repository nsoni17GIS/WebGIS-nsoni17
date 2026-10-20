-- Question 1: How many hydration stations are in Phoenix?
SELECT COUNT(*)
FROM cooling_centers
WHERE city = 'Phoenix'
AND kind = 'Hydration Station';



-- Question 2: Which sites in Mesa allow pets?
SELECT name
FROM cooling_centers
WHERE city = 'Mesa'
AND pets = 'Yes';



-- Question 3: List every Scottsdale site alphabetically
SELECT name
FROM cooling_centers
WHERE city = 'Scottsdale'
ORDER BY name ASC;



-- Question 4: How many site names contain the word center, any case?
SELECT COUNT(*)
FROM cooling_centers
WHERE name ILIKE '%center%';

