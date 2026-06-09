import java.util.ArrayList;
import java.util.List;
class Test
{
    static void add(List<? super Integer> lst)
    {
        lst.add(10);
        lst.add(20);
    }   
    static double sum(List<? extends Number> lst)
    {
        double tot = 0.0;
        for (Number num : lst) {
            tot += num.doubleValue();
        }
        return tot;
    }
}

public class GenericWildCardEg2 {
    public static void main(String[] args) {
        List<Number> lst = new ArrayList<>();
        Test.add(lst);
        System.out.println(lst);    
    }
}


// import java.util.*;


// class Test
// {
//     static void add(List<? super Integer> lst)
//     {
//         lst.add(10);
//         lst.add(20);
//     }   

//     static double sum(List<? extends Number> lst)
//     {
//         double tot = 0.0;
//         for (Number num : lst) {
//             tot += num.doubleValue();
//         }
//         return tot;
//     }
// }

// public class GenericWildCardEg2 {
//     public static void main(String[] args) {
//         List<Number> lst = new ArrayList<>();
//         Test.add(lst);
//         System.out.println(lst); 
        
//         List<Integer> lst1 = Arrays.asList(1,2,3,4);
//         System.out.println(Test.sum(lst1));
//         List<Double> lst2 = Arrays.asList(1.5, 2.5, 3.5);
//         System.out.println(Test.sum(lst2));
//     }
// }