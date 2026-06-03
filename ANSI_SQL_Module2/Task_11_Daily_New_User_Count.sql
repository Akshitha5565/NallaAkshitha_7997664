-- =====================================================
-- TASK 11: Daily New User Count
-- Find number of users registered each day
-- in the last 7 days
-- =====================================================


USE EventManagement;


SELECT
    registration_date,
    COUNT(user_id) AS total_new_users


FROM Users


WHERE registration_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)


GROUP BY
    registration_date


ORDER BY
    registration_date;