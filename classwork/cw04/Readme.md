
# CW04: SQL Queries

# Exercise-1

## Question 1: How many hydration stations are in Phoenix?

Answer: 56 hydration stations.

![Question 1 SQL Result](Images/question1.png)


## Question 2: Which sites in Mesa allow pets?

Answer: First United Methodist Church of Mesa, Outreach Center.

![Question 2 SQL Result](Images/question2.png)


## Question 3: List every Scottsdale site alphabetically.

Answer: The following 10 sites are in Scottsdale, listed alphabetically.

1. Appaloosa Library
2. Arabian Library
3. Cholla Health Center
4. Civic Center Library
5. Granite Reef Senior Center
6. Mustang Library
7. Paiute Neighborhood Center
8. Scottsdale Congregational United Church of Christ
9. Via Linda Senior Center
10. Vista del Camino Community Center

![Question 3 SQL Result](Images/question3.png)


## Question 4: How many sites are there in Tempe?

Answer: There are 3 sites in tempe.

![Question 4 SQL Result](Images/question4.png)

# Exercise-2

## Question 1: How many rail stations does each city have? Biggest count first.

Answer: Phoenix has 41 rail stations, Tempe has 23, and Mesa has 7, listed from highest to lowest.

![Question 1 Result](<Images/How many rail stations does each city have.png>)

## Question 2: Which sites in cities of fewer than 50,000 people, with the population?

Answer: There are 8 sites in 5 cities: El Mirage (35,805 people, 4 sites), Fountain Hills (23,820, 1 site), Gila Bend (1,892, 1 site), Guadalupe (5,322, 1 site), and Litchfield Park (6,847, 1 site).

![Question 2 Result](<Images/Which sites in cities of fewer than 50,000 people, with the population.png>)

## Question 3: Which Maricopa cities have at least one library site?

Answer: There are 14 cities: Buckeye, Chandler, El Mirage, Fountain Hills, Gilbert, Glendale, Goodyear, Guadalupe, Litchfield Park, Mesa, Peoria, Phoenix, Scottsdale, and Surprise.

![Question 3 Result](<Images/Which Maricopa cities have at least one library site.png>)

## Question 4: What is the Average population of the cities that have at least one site.

Answer: The average population of cities with at least one site is 235,913.18.
I used AVG, JOIN, and GROUP BY without using WITH or SELECT DISTINCT.(extra credit)

![Question 4 Result](<Images/What is the Average population of the cities that have at least one site.png>)

# Exercise-3

## Question 1: How many hydration stations are within 400 m of a light rail station?

Answer: There are 9 hydration stations within 400 meters of a light rail station.

![Question 1 Result](<Images/How many hydration stations are within 400 m of a light rail station.png>)

## Question 2: How many streetcar stations are there, and in which cities?

Answer: There are 14 streetcar stations, and all are located in Tempe.

![Question 2 Result](<Images/How many streetcar stations are there, and in which cities.png>)

## Question 3: Which station is nearest to Burton Barr Central Library, and how far?

Answer: McDowell / Central Ave is the nearest rail station to Burton Barr Central Library, approximately 253 meters away.

![Question 3 Result](<Images/Which station is nearest to Burton Barr Central Library, and how far.png>)

## Question 4: How many sites fall inside Mesa's polygon, and how many say city = 'Mesa'?

Answer: 13 sites fall inside Mesa's polygon, and 13 sites have Mesa listed in the city column. Both queries return the same count.

![Question 4 Result](<Images/How many sites fall inside Mesa's polygon, and how many say city = 'Mesa'.png>)


## Note


1. **SQL LIKE and ILIKE:** I used W3Schools SQL LIKE to understand how to search for specific text in SQL. The website helped me understand how LIKE, ILIKE, and the % symbol work, especially how ILIKE '%library%' finds names containing "library" regardless of uppercase or lowercase letters.

2. **Markdown images:** I had trouble displaying my screenshots in the README.md file. ChatGPT helped me understand how to write the correct image path in Markdown so the screenshots would appear.


