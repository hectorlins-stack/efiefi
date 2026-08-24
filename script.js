function mostrarMensagem() {
    document.getElementById("mensagem").innerHTML =
    "Você é importante! Procure ajuda e nunca aceite o bullying.";
}
```java
import java.util.Scanner;

public class ContraBullying {

    static Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {

        int opcao;

        do {
            System.out.println("\n=================================");
            System.out.println("       🛡️ CONTRA O BULLYING");
            System.out.println("=================================");
            System.out.println("1 - O que é bullying?");
            System.out.println("2 - Como ajudar?");
            System.out.println("3 - Mensagem de apoio");
            System.out.println("4 - Fazer uma denúncia");
            System.out.println("5 - Sair");
            System.out.println("=================================");
            System.out.print("Escolha uma opção: ");

            opcao = scanner.nextInt();
            scanner.nextLine();

            switch (opcao) {

                case 1:
                    mostrarSobreBullying();
                    break;

                case 2:
                    mostrarComoAjudar();
                    break;

                case 3:
                    mostrarApoio();
                    break;

                case 4:
                    fazerDenuncia();
                    break;

                case 5:
                    System.out.println("\nObrigado por ajudar a combater o bullying!");
                    break;

                default:
                    System.out.println("\nOpção inválida!");
            }

        } while (opcao != 5);

        scanner.close();
    }

    public static void mostrarSobreBullying() {
        System.out.println("\n--- O QUE É BULLYING? ---");

        System.out.println(
            "Bullying é um comportamento agressivo e repetitivo "
          + "que pode causar sofrimento, medo ou humilhação."
        );

        System.out.println("\nO bullying pode acontecer:");
        System.out.println("- Na escola");
        System.out.println("- Na internet");
        System.out.println("- Em grupos de amigos");
        System.out.println("- Em outros ambientes");
    }

    public static void mostrarComoAjudar() {
        System.out.println("\n--- COMO AJUDAR? ---");

        System.out.println("1. Apoie quem está sofrendo.");
        System.out.println("2. Não participe das agressões.");
        System.out.println("3. Converse com um adulto de confiança.");
        System.out.println("4. Denuncie situações de bullying.");
        System.out.println("5. Incentive o respeito e a amizade.");
    }

    public static void mostrarApoio() {
        System.out.println("\n--- MENSAGEM DE APOIO ---");

        System.out.println(
            "\n💙 Você é importante!"
        );

        System.out.println(
            "Você não precisa enfrentar o bullying sozinho."
        );

        System.out.println(
            "Procure alguém de confiança e peça ajuda."
        );

        System.out.println(
            "Respeito começa com cada um de nós! 🌈"
        );
    }

    public static void fazerDenuncia() {

        System.out.println("\n--- FAZER UMA DENÚNCIA ---");

        System.out.print("Digite seu nome: ");
        String nome = scanner.nextLine();

        System.out.print("Conte o que aconteceu: ");
        String relato = scanner.nextLine();

        System.out.println("\n=================================");
        System.out.println("DENÚNCIA REGISTRADA");
        System.out.println("=================================");
        System.out.println("Nome: " + nome);
        System.out.println("Relato: " + relato);
        System.out.println("=================================");

        System.out.println(
            "\nObrigado por falar sobre o problema."
        );

        System.out.println(
            "Procure também um adulto de confiança "
          + "para receber ajuda."
        );
    }
}
```

