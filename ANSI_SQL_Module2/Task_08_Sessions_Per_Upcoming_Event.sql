-- =====================================================
-- TASK 8: Sessions per Upcoming Event
-- Display upcoming events with number of sessions
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    e.city,
    e.start_date,
    COUNT(s.session_id) AS total_sessions


FROM Events e


LEFT JOIN Sessions s
ON e.event_id = s.event_id


WHERE e.status = 'upcoming'


GROUP BY
    e.event_id,
    e.title,
    e.city,
    e.start_date


ORDER BY
    e.start_date;