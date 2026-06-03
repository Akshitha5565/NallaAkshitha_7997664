import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class StudentDAO {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/studentdb";
        String username = "root";
        String password = "root123"; // Replace with your password

        try {

            Connection con =
                    DriverManager.getConnection(
                            url,
                            username,
                            password);

            Statement stmt = con.createStatement();

            // INSERT
            stmt.executeUpdate(
                    "INSERT INTO students VALUES (4,'Kiran',23)");

            System.out.println("Record Inserted Successfully");

            // UPDATE
            stmt.executeUpdate(
                    "UPDATE students SET age = 24 WHERE id = 4");

            System.out.println("Record Updated Successfully");

            // DELETE
            stmt.executeUpdate(
                    "DELETE FROM students WHERE id = 4");

            System.out.println("Record Deleted Successfully");

            con.close();

        } catch (Exception e) {

            System.out.println(e);
        }
    }
}