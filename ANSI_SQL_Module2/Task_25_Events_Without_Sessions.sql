-- =====================================================
-- TASK 25: Events Without Sessions
-- Display events that have no sessions scheduled
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    e.city,
    e.start_date,
    e.end_date,
    e.status


FROM Events e


LEFT JOIN Sessions s
ON e.event_id = s.event_id


WHERE
    s.session_id IS NULL;