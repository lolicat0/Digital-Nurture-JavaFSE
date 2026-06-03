import java.util.List;

record Person(String name, int age) {}

public class RecordExample {

    public static void main(String[] args) {

        List<Person> persons =
                List.of(
                        new Person("Ram", 20),
                        new Person("Sam", 17),
                        new Person("Tom", 25)
                );

        System.out.println(
                "All Persons:");

        persons.forEach(System.out::println);

        System.out.println(
                "\nAge >= 18:");

        persons.stream()
                .filter(p -> p.age() >= 18)
                .forEach(System.out::println);
    }
}