import java.io.*;
import java.net.*;

public class FileClient {

    public static void main(String[] args) {

        try {

            Socket socket =
                    new Socket(
                    "localhost",
                    7777);


            FileInputStream fis =
                    new FileInputStream(
                    "sample.txt");


            OutputStream output =
                    socket.getOutputStream();


            byte[] data =
                    new byte[1024];


            int count;


            while((count=fis.read(data))!=-1) {

                output.write(data,0,count);

            }


            System.out.println(
                    "File Sent Successfully");


            fis.close();
            socket.close();


        } catch(Exception e) {

            System.out.println(e);

        }
    }
}