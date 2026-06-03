import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class LambdaExpressions {

    public static void main(String[] args) {

        List<String> names = new ArrayList<>();

        names.add("Rahul");
        names.add("Akshuu");
        names.add("Priya");
        names.add("Kiran");

        System.out.println("Before Sorting:");
        System.out.println(names);

        Collections.sort(names, (a, b) -> a.compareTo(b));

        System.out.println("After Sorting:");
        System.out.println(names);
    }
}