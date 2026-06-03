class Box<T> {


    private T value;


    public void setValue(T value) {

        this.value = value;

    }


    public T getValue() {

        return value;

    }

}



public class GenericDemo {


    public static void main(String[] args) {


        // Integer type

        Box<Integer> intBox =
                new Box<>();


        intBox.setValue(100);


        System.out.println(
                "Integer Value: "
                + intBox.getValue());



        // String type

        Box<String> stringBox =
                new Box<>();


        stringBox.setValue(
                "Hello Java");


        System.out.println(
                "String Value: "
                + stringBox.getValue());


    }
}