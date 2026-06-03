-- =====================================================
-- TASK 21: Top Feedback Providers
-- Display top 5 users with highest feedback count
-- =====================================================


USE EventManagement;


SELECT
    u.user_id,
    u.full_name AS user_name,
    u.email,
    u.city,

    COUNT(f.feedback_id) AS total_feedbacks


FROM Users u


JOIN Feedback f
ON u.user_id = f.user_id


GROUP BY
    u.user_id,
    u.full_name,
    u.email,
    u.city


ORDER BY
    total_feedbacks DESC


LIMIT 5;