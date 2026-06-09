public class AlphabetGrid {
    public static void main(String[] args) {
        int rows = 5;
        int cols = 5;
        char ch = 'A';

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                System.out.print(ch + " ");
                ch++;
                if (ch > 'Z') {
                    ch = 'A';
                }
            }
            System.out.println();
        }
    }
}