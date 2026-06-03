import java.io.*;
import java.net.*;

public class Server {

    public static void main(String[] args) {

        try {

            ServerSocket ss = new ServerSocket(9999);

            System.out.println("Server started");
            System.out.println("Waiting for client...");

            Socket s = ss.accept();

            DataInputStream dis =
                new DataInputStream(s.getInputStream());

            String message = dis.readUTF();

            System.out.println("Client Message: " + message);

            ss.close();

        } catch(Exception e) {
            System.out.println(e);
        }
    }
}