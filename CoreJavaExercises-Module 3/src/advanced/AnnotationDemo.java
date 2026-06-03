import java.lang.annotation.*;
import java.lang.reflect.*;


// Create Custom Annotation

@Retention(RetentionPolicy.RUNTIME)
@interface MyAnnotation {

    String value();

}


// Apply Annotation

@MyAnnotation(value = "Java Custom Annotation Example")
class DemoClass {


    public void display() {

        System.out.println("Display Method");

    }
}


// Main Class

public class AnnotationDemo {


    public static void main(String[] args) {


        try {


            Class<?> obj =
                    DemoClass.class;


            MyAnnotation annotation =
                    obj.getAnnotation(
                            MyAnnotation.class);


            System.out.println(
                    annotation.value());


        } catch(Exception e) {


            System.out.println(e);


        }
    }
}