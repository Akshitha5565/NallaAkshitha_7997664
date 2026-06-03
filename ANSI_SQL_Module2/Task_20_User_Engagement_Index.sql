-- =====================================================
-- TASK 20: User Engagement Index
-- Count events attended and feedbacks submitted
-- by each user
-- =====================================================


USE EventManagement;


SELECT
    u.user_id,
    u.full_name AS user_name,
    u.email,
    u.city,


    COUNT(DISTINCT r.event_id) AS events_attended,


    COUNT(DISTINCT f.feedback_id) AS feedback_submitted


FROM Users u


LEFT JOIN Registrations r
ON u.user_id = r.user_id


LEFT JOIN Feedback f
ON u.user_id = f.user_id


GROUP BY
    u.user_id,
    u.full_name,
    u.email,
    u.city


ORDER BY
    events_attended DESC;