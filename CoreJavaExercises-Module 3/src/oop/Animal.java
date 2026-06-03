class AnimalBase {

    void makeSound() {
        System.out.println("Animal makes a sound");
    }
}

class Dog extends AnimalBase {

    @Override
    void makeSound() {
        System.out.println("Bark");
    }
}

public class Animal {

    public static void main(String[] args) {

        AnimalBase animal = new AnimalBase();
        animal.makeSound();

        Dog dog = new Dog();
        dog.makeSound();
    }
}