import java.io.*;

class Student implements Serializable {

    int id;
    String name;

    Student(int id, String name) {

        this.id = id;
        this.name = name;

    }
}


public class SerializationDemo {

    public static void main(String[] args) {


        // Serialization

        try {

            Student s1 =
                    new Student(101,"Akshuu");


            FileOutputStream fos =
                    new FileOutputStream("student.ser");


            ObjectOutputStream oos =
                    new ObjectOutputStream(fos);


            oos.writeObject(s1);


            oos.close();
            fos.close();


            System.out.println(
                "Object Saved Successfully");


        } catch(Exception e) {

            System.out.println(e);
        }



        // Deserialization

        try {

            FileInputStream fis =
                    new FileInputStream("student.ser");


            ObjectInputStream ois =
                    new ObjectInputStream(fis);


            Student s2 =
                    (Student)ois.readObject();


            System.out.println(
                    "Student ID: " + s2.id);


            System.out.println(
                    "Student Name: " + s2.name);


            ois.close();
            fis.close();


        } catch(Exception e) {

            System.out.println(e);
        }
    }
}