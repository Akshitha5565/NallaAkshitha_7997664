-- TASK 4: Peak Session Hours
-- Count sessions scheduled between 10 AM and 12 PM for each event


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    COUNT(s.session_id) AS session_count

FROM Events e

LEFT JOIN Sessions s
ON e.event_id = s.event_id

AND TIME(s.start_time) BETWEEN '10:00:00' AND '12:00:00'

GROUP BY
    e.event_id,
    e.title;