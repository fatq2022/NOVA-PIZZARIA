	var menuListArray = [
    {nome: "Pizza Vegetariana", preco: 35.00},
    {nome: "Pizza de Frango", preco: 40.00},
    {nome: "Pizza Portuguesa", preco: 45.00},
    {nome: "Pizza Quatro Queijos", preco: 42.00},
    {nome: "Pizza de Calabresa", preco: 38.00},
    {nome: "Pizza Extravaganza", preco: 50.00}
];

var totalCompra = 0; // Variável para armazenar a soma

function getMenu() {
    var htmldata = "";
    menuListArray.sort((a, b) => a.nome.localeCompare(b.nome));
    for (var i = 0; i < menuListArray.length; i++) {
        htmldata += menuListArray[i].nome + " - <b>R$ " + menuListArray[i].preco.toFixed(2) + "</b><br>";
    }
    document.getElementById("displayMenu").innerHTML = htmldata;
}

function addItem() {
    var htmldata = "";
    var imgtags = '<img id="im1" src="pizzalmg.png"/>';
    menuListArray.sort((a, b) => a.nome.localeCompare(b.nome));

    for (var i = 0; i < menuListArray.length; i++) {
        // Adicionamos botões de Comprar e Retirar ao lado de cada pizza
        htmldata += imgtags + menuListArray[i].nome + " - R$ " + menuListArray[i].preco.toFixed(2) + 
                    ' <button class="btn btn-primary btn-xs" onclick="comprarPizza(' + menuListArray[i].preco + ')">Adicionar</button>' +
                    ' <button class="btn btn-warning btn-xs" onclick="removerPizza(' + menuListArray[i].preco + ')">Remover</button><br>';
    } 
    document.getElementById("displayAddedMenu").innerHTML = htmldata;
}

function addTop() {
    var itemNome = document.getElementById("addItem").value;
    var itemPreco = prompt("Qual o preço desta pizza?");
    if(itemNome !== "" && itemPreco !== null) {
        menuListArray.push({nome: itemNome, preco: parseFloat(itemPreco)});
        addItem();
        document.getElementById("addItem").value = ""; 
    }
}

function undoAdd() {
    if (menuListArray.length > 6) {
        menuListArray.pop(); 
        addItem(); 
    } else {
        alert("Você não pode remover as pizzas fixas!");
    }
}

// FUNÇÃO PARA SOMAR
function comprarPizza(valor) {
    totalCompra += valor;
    atualizarTotal();
}

// FUNÇÃO PARA SUBTRAIR
function removerPizza(valor) {
    if (totalCompra >= valor) {
        totalCompra -= valor;
        atualizarTotal();
    } else {
        alert("O carrinho já está vazio!");
    }
}

function atualizarTotal() {
    document.getElementById("valorTotal").innerHTML = "Total da Compra: R$ " + totalCompra.toFixed(2);
}