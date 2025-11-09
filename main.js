function gerarNome() {
    let nome = document.getElementById("nome").value.trim();

    if (nome.length === 0) {
    document.getElementById("resultado").textContent = "Digite um nome primeiro!";
    return;
    }

    // Deixa a primeira letra maiúscula
    let primeiraLetra = nome.charAt(0).toUpperCase();
    let resto = nome.slice(1).toLowerCase();
    let nomeFormatado = primeiraLetra + resto;

    // Lista de palavras secretas
    let poderes = ["Shadow", "Blaze", "Storm", "Thunder", "Nova", "Frost", "Flame", "Phantom"];
    let poderAleatorio = poderes[Math.floor(Math.random() * poderes.length)];

    // Gera o supernome
    let superNome = `${nomeFormatado} ${poderAleatorio}`;

    document.getElementById("resultado").textContent = `Seu Supernome é: ${superNome}!`;
}