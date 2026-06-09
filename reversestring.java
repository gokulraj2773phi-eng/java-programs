public class reversestring{
    public static void main(string[] args){
        string str = "hello";
        public static string reverse(string str){
            string reversed="";
            for(int i=str.length()-1;i>=0;i--){
                reversed+=str.charAt(i);
            }
            return reversed;   
        }
    }
}