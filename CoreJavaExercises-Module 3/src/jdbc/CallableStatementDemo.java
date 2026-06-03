import java.sql.*;

public class CallableStatementDemo {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/studentdb";
        String username = "root";
        String password = "root123";   // change if your password different

        try {

            Connection con =
                    DriverManager.getConnection(url, username, password);

            CallableStatement cs =
                    con.prepareCall("{CALL GetAllStudents()}");

            ResultSet rs = cs.executeQuery();

            System.out.println("Student Details:");

            while(rs.next()) {

                System.out.println(
                        rs.getInt("id") + " "
                        + rs.getString("name") + " "
                        + rs.getInt("age")
                );
            }

            con.close();

        } catch(Exception e) {

            System.out.println(e);
        }
    }
}