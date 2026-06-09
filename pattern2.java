public class pattern2{
    public static void main(String[] args){
         int num=1234;
    }
    public static int pattern2(int num){
        int count=1;
        while(num>0){
            int last=num%10;
            if(last%2==0){
                count++;
            }
            num=num/10;
        }
        System.out.println(count);
        return count;
    }
}
