-- TASK 5: Most Active Cities
-- List top 5 cities with highest number 
-- of distinct user registrations


USE EventManagement;


SELECT
    u.city,
    COUNT(DISTINCT r.user_id) AS total_registered_users

FROM Users u

JOIN Registrations r
ON u.user_id = r.user_id

GROUP BY
    u.city

ORDER BY
    total_registered_users DESC

LIMIT 5;