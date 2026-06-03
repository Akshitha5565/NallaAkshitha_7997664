import java.lang.reflect.*;

class Employee {

    int id;
    String name;


    public void display() {

        System.out.println("Employee Details");

    }
}


public class ReflectionDemo {

    public static void main(String[] args) {


        try {

            Class<?> cls =
                    Class.forName("Employee");


            System.out.println(
                    "Class Name: "
                    + cls.getName());


            System.out.println("\nFields:");

            Field[] fields =
                    cls.getDeclaredFields();


            for(Field f : fields) {

                System.out.println(
                        f.getName());

            }



            System.out.println("\nMethods:");

            Method[] methods =
                    cls.getDeclaredMethods();


            for(Method m : methods) {

                System.out.println(
                        m.getName());

            }


        } catch(Exception e) {

            System.out.println(e);

        }
    }
}