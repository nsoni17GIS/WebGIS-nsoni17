--Exercise -1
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
ORDER BY name;

-- Question 4: How many sites are there in Tempe?
SELECT COUNT(*)
FROM cooling_centers
where city='Tempe';

--Exercise -2
select * from rail_stations;
select * from cooling_centers;
select * from rail_lines;
select * from cities;

--Question 1:How many rail stations does each city have? Biggest count first 
SELECT city, COUNT(*)
FROM rail_stations
GROUP BY city
ORDER BY COUNT(*) DESC;

--Question 2:Which sites in cities of fewer than 50,000 people, with the population?
SELECT c.name, c.city, ci.pop_2020
FROM cooling_centers AS c
JOIN cities AS ci ON ci.name = c.city
WHERE ci.pop_2020 < 50000;

--Question 3:Which Maricopa cities have at least one library site?
SELECT DISTINCT c.city
FROM cooling_centers AS c
JOIN cities ci ON ci.name = c.city
WHERE ci.county = 'Maricopa'
AND c.name ILIKE '%library%';


--Question 4:What is the Average population of the cities that have at least one site?. 
SELECT AVG(ci.pop_2020)
FROM cities AS ci
JOIN (SELECT city
    FROM cooling_centers AS C
    GROUP BY city
) C ON ci.name = c.city;

--Exercise -3

--Question 1:How many hydration stations are within 400 m of a light rail station?
SELECT COUNT(DISTINCT c.id)
FROM cooling_centers c
JOIN rail_stations s
ON ST_DWithin(c.geom::geography, s.geom::geography, 400)
WHERE c.kind = 'Hydration Station'
AND s.service = 'Light Rail';

--Question 2:How many streetcar stations are there, and in which cities?
SELECT city, COUNT(*) AS stops
FROM rail_stations
WHERE service = 'StreetCar'
GROUP BY city;

--Question 3:Which station is nearest to Burton Barr Central Library, and how far? 
SELECT s.name,
       round(ST_Distance(c.geom::geography, s.geom::geography)) AS meters
FROM cooling_centers c
CROSS JOIN rail_stations s
WHERE c.name = 'Burton Barr Central Library'
ORDER BY meters
LIMIT 1;

--Question 4:How many sites fall inside Mesa's polygon, and how many say city = 'Mesa'? 
SELECT COUNT(*)
FROM cooling_centers c
JOIN cities ci ON ST_Within(c.geom, ci.geom)
WHERE ci.name = 'Mesa';

SELECT COUNT(*)
FROM cooling_centers
WHERE city = 'Mesa';







