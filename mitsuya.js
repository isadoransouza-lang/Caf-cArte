let imagem = ["/IMG/c.expre.jpg", "/IMG/c.am.jpg", "/IMG/capp.jpg", "/IMG/latt.jpg", "/IMG/moch.jpg", "/IMG/atto.jpg", "/IMG/OIP.webp", "/IMG/affog.webp", "/IMG/queijo.jpg", "/IMG/frango.png"];
let texto = ["Café Expresso", "Café Americano", "Cappuccino", "Latte (Café com leite)","Mocha", "Macchiato", "Café Gelado (Iced Coffee)",
    "Affogato", "Café com Pão de Queijo(Combo Especial do Dia)", "Macchiato com Torta de Frango(Combo Especial do Dia)"
 ];
let peq = ["Bebida curta e intensa, feita sob alta pressão. Tem sabor forte e marcante, ideal para quem gosta de café puro.",
     "É o expresso diluído em água quente, ficando mais suave e com maior volume.",
      "Mistura de café expresso, leite vaporizado e espuma. Cremoso e equilibrado, é um dos mais populares.",
    "Tem mais leite do que café, ficando mais suave e levemente adocicado.",
"Combina café, leite e chocolate. Ideal para quem gosta de bebidas doces.",
"Expresso com um toque de leite ou espuma. Mantém o sabor forte, mas um pouco suavizado.", "Servido frio com gelo, é refrescante e pode ser adoçado ou combinado com leite.",
"Sobremesa italiana com uma bola de sorvete (geralmente baunilha) “afogada” em café expresso quente.", "O café da sua preferencia com um delicioso pão de queijo.", 
"Um delicioso macchiato com um torta de frango incrivel."];
let preco = [4, 5, 8, 7, 10, 7, 8, 12, 15, 25];
let compra = ["A vista no pix ou cartão", "A vista no pix ou cartão", "A vista no pix ou cartão", "A vista no pix ou cartão", 
    "A vista no pix ou cartão","A vista no pix ou cartão", "A vista no pix ou cartão", "A vista no pix ou cartão", "A vista no pix ou cartão", "A vista no pix ou cartão"];
let i 
let carrinho = [];
let total = 0;
function criarCard() {
    let conta = document.querySelector('.conta');

    for (i = 0; i < texto.length; i++) {
        conta.innerHTML += `<div class="conteiner" id="conteiner">
            <img src="${imagem[i]}" alt="brasas">
            <p class="texto-pequeno">${texto[i]}</p>
            <p class="pequeno">${peq[i]}</p>
            <p class="Preço">${preco[i]}</p>
            <p class="Preço-pagamento">${compra[i]}</p>

            <input type="number" id="qtd${i}" value="1" min="1">

            <button type="button" onclick="comprar(${i})">Comprar</button>

        </div>`
    }
}

function comprar(i) {
    let quantidade = Number(document.getElementById("qtd" + i).value);

    if (quantidade < 1) {
        alert("Escolha uma quantidade válida!");
        return;
    }

    carrinho.push({
        nome: texto[i],
        quantidade: quantidade,
        valor: preco[i] * quantidade
    });

    mostrarCarrinho();
}

function mostrarCarrinho() {
    let lista = document.getElementById("carrinho");
    lista.innerHTML = "";
    total = 0;

    for (let i = 0; i < carrinho.length; i++) {
        lista.innerHTML += `
            <p>${carrinho[i].nome} - 
            Quantidade: ${carrinho[i].quantidade} - 
            R$ ${carrinho[i].valor.toFixed(2).replace(".", ",")}</p>
            
        `;

        total += carrinho[i].valor;
    }

    document.getElementById("total").innerHTML =
        "Total da compra: R$ " + total.toFixed(2).replace(".", ",");
}

criarCard()