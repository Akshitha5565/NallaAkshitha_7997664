USE EventManagement;


SELECT 
    u.user_id,
    u.full_name,
    u.city,
    e.title AS event_name,
    e.start_date,
    e.status

FROM Users u

JOIN Registrations r
ON u.user_id = r.user_id

JOIN Events e
ON r.event_id = e.event_id

WHERE e.status='upcoming'
AND u.city=e.city

ORDER BY e.start_date;