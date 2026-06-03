-- =====================================================
-- TASK 12: Event with Maximum Sessions
-- Display event having highest number of sessions
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    COUNT(s.session_id) AS total_sessions


FROM Events e


JOIN Sessions s
ON e.event_id = s.event_id


GROUP BY
    e.event_id,
    e.title


HAVING COUNT(s.session_id) = 
(
    SELECT 
        MAX(session_count)

    FROM
    (
        SELECT 
            COUNT(session_id) AS session_count

        FROM Sessions

        GROUP BY event_id

    ) AS session_table
);