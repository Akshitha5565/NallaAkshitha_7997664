import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class TransactionHandling {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/studentdb";
        String username = "root";
        String password = "root123"; // Replace with your MySQL password

        try {

            Connection con = DriverManager.getConnection(
                    url,
                    username,
                    password);

            // Disable auto commit
            con.setAutoCommit(false);

            Statement stmt = con.createStatement();

            stmt.executeUpdate(
                    "INSERT INTO students VALUES (5,'John',21)");

            stmt.executeUpdate(
                    "INSERT INTO students VALUES (6,'David',22)");

            // Save changes permanently
            con.commit();

            System.out.println(
                    "Transaction Committed Successfully");

            con.close();

        } catch (Exception e) {

            System.out.println(
                    "Transaction Failed");

            e.printStackTrace();
        }
    }
}