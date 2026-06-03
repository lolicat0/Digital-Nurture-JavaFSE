import java.lang.reflect.Method;

class Student {

    public void show() {

        System.out.println(
                "Reflection Example");
    }
}

public class ReflectionDemo {

    public static void main(String[] args)
            throws Exception {

        Class<?> cls =
                Class.forName("Student");

        Method[] methods =
                cls.getDeclaredMethods();

        System.out.println(
                "Methods:");

        for(Method m : methods) {

            System.out.println(
                    m.getName());
        }

        Object obj =
                cls.getDeclaredConstructor()
                .newInstance();

        Method method =
                cls.getMethod("show");

        method.invoke(obj);
    }
}