import java.io.*;
import java.net.*;

public class Client {

    public static void main(String[] args) {

        try {

            Socket s =
                new Socket("127.0.0.1",9999);

            DataOutputStream dos =
                new DataOutputStream(s.getOutputStream());

            dos.writeUTF("Hello Server");

            dos.close();
            s.close();

        } catch(Exception e) {
            System.out.println(e);
        }
    }
}