-- =====================================================
-- TASK 24: Average Session Duration per Event
-- Calculate average session duration in minutes
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,


    AVG(
        TIMESTAMPDIFF(
            MINUTE,
            s.start_time,
            s.end_time
        )
    ) AS average_duration_minutes


FROM Events e


JOIN Sessions s
ON e.event_id = s.event_id


GROUP BY
    e.event_id,
    e.title


ORDER BY
    average_duration_minutes DESC;