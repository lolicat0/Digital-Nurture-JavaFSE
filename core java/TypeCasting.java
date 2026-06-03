public class TypeCasting {
    public static void main(String[] args) {

        double d = 25.75;
        int num = (int) d;

        int x = 50;
        double y = (double) x;

        System.out.println("Double Value: " + d);
        System.out.println("Converted to Int: " + num);

        System.out.println("Integer Value: " + x);
        System.out.println("Converted to Double: " + y);
    }
}