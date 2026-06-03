-- =====================================================
-- TASK 18: Resource Availability Check
-- List events without uploaded resources
-- =====================================================


USE EventManagement;


SELECT
    e.event_id,
    e.title AS event_name,
    e.city,
    e.start_date,
    e.status


FROM Events e


LEFT JOIN Resources r
ON e.event_id = r.event_id


WHERE
    r.resource_id IS NULL;