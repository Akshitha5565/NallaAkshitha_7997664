-- =====================================================
-- TASK 14: Most Registered Events
-- List top 3 events based on total registrations
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    e.city,
    COUNT(r.registration_id) AS total_registrations


FROM Events e


JOIN Registrations r
ON e.event_id = r.event_id


GROUP BY
    e.event_id,
    e.title,
    e.city


ORDER BY
    total_registrations DESC


LIMIT 3;