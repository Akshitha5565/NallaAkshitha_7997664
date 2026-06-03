-- =====================================================
-- TASK 22: Duplicate Registrations Check
-- Find users registered multiple times 
-- for the same event
-- =====================================================


USE EventManagement;


SELECT
    u.user_id,
    u.full_name AS user_name,

    e.event_id,
    e.title AS event_name,

    COUNT(r.registration_id) AS registration_count


FROM Registrations r


JOIN Users u
ON r.user_id = u.user_id


JOIN Events e
ON r.event_id = e.event_id


GROUP BY
    u.user_id,
    u.full_name,
    e.event_id,
    e.title


HAVING
    COUNT(r.registration_id) > 1;