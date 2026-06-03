-- TASK 3: Inactive Users
-- Retrieve users who have not registered 
-- for any events in the last 90 days


USE EventManagement;


SELECT 
    u.user_id,
    u.full_name,
    u.email,
    u.city,
    MAX(r.registration_date) AS last_registration_date

FROM Users u

LEFT JOIN Registrations r
ON u.user_id = r.user_id

GROUP BY 
    u.user_id,
    u.full_name,
    u.email,
    u.city

HAVING 
    last_registration_date IS NULL

OR

    last_registration_date < DATE_SUB(CURDATE(), INTERVAL 90 DAY);