-- =====================================================
-- TASK 16: Unregistered Active Users
-- Find users created in last 30 days
-- but not registered for events
-- =====================================================


USE EventManagement;


SELECT
    u.user_id,
    u.full_name,
    u.email,
    u.city,
    u.registration_date


FROM Users u


LEFT JOIN Registrations r
ON u.user_id = r.user_id


WHERE
    u.registration_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)


AND

    r.registration_id IS NULL;