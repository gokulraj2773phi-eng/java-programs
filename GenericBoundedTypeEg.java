// class Calculator <T extends Number>
// {
//     T num;
//     Calculator(T num)
//     {
//         this.num = num;
//     }
//     double square()
//     {
//         return num.doubleValue() * num.doubleValue();
//     }
// }
// public class GenericBoundedTypeEg {
//     public static void main(String[] args) {
//         Calculator<Integer> c1 = new Calculator<>(2);
//         Calculator<Double> c2 = new Calculator<>(4.5);
//         //Calculator<String> c3 = new Calculator<>("Hello"); // This will cause a compile-time error
//         System.out.println(c1.square());
//         System.out.println(c2.square());
//         //System.out.println(c3.square());
//     }
// }
