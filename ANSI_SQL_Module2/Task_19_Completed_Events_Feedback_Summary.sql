-- =====================================================
-- TASK 19: Completed Events with Feedback Summary
-- Show registrations and average rating 
-- for completed events
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    e.city,

    COUNT(DISTINCT r.registration_id) AS total_registrations,

    AVG(f.rating) AS average_rating


FROM Events e


LEFT JOIN Registrations r
ON e.event_id = r.event_id


LEFT JOIN Feedback f
ON e.event_id = f.event_id


WHERE
    e.status = 'completed'


GROUP BY
    e.event_id,
    e.title,
    e.city;