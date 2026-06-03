import java.sql.*;
import java.util.Scanner;

public class PreparedStatementDemo {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/studentdb";
        String username = "root";
        String password = "root123";

        Scanner sc = new Scanner(System.in);

        try {

            Connection con =
                    DriverManager.getConnection(
                            url,
                            username,
                            password);

            String query =
                    "INSERT INTO students(id, name, age) VALUES (?, ?, ?)";

            PreparedStatement ps =
                    con.prepareStatement(query);

            System.out.print("Enter Student ID: ");
            ps.setInt(1, sc.nextInt());

            sc.nextLine();

            System.out.print("Enter Student Name: ");
            ps.setString(2, sc.nextLine());

            System.out.print("Enter Student Age: ");
            ps.setInt(3, sc.nextInt());

            int rows = ps.executeUpdate();

            System.out.println(rows + " record inserted.");

            con.close();

        } catch (Exception e) {

            System.out.println(e);
        }

        sc.close();
    }
}