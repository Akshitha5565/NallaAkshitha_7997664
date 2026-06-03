import java.io.*;
import java.net.*;

public class FileServer {

    public static void main(String[] args) {

        try {

            ServerSocket server =
                    new ServerSocket(7777);

            System.out.println("File Server Started");
            System.out.println("Waiting for file...");

            Socket socket =
                    server.accept();


            FileOutputStream fos =
                    new FileOutputStream(
                            "received.txt");


            InputStream input =
                    socket.getInputStream();


            byte[] data =
                    new byte[1024];


            int count;


            while((count=input.read(data)) != -1) {

                fos.write(data,0,count);

            }


            System.out.println(
                    "File Received Successfully");


            fos.close();
            socket.close();
            server.close();


        } catch(Exception e) {

            System.out.println(e);

        }
    }
}