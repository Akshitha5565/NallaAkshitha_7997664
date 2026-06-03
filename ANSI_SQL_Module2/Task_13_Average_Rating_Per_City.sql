-- =====================================================
-- TASK 13: Average Rating per City
-- Calculate average feedback rating of events 
-- conducted in each city
-- =====================================================


USE EventManagement;


SELECT
    e.city,
    AVG(f.rating) AS average_rating,
    COUNT(f.feedback_id) AS total_feedbacks


FROM Events e


JOIN Feedback f
ON e.event_id = f.event_id


GROUP BY
    e.city


ORDER BY
    average_rating DESC;