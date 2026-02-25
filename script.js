//dados
function getQueryParams(){
    const params = new URLSearchParams (window.location.search);

    return {
        nome: params.get('nome'),
        email: params.get('email'),
        cidade: params.get('cidade'),
        ajuda: params.get('ajuda'),
        telefone: params.get('telefone'),

    };
}

//exibir dados
function exibirDados (){
    const dados = getQueryParams();
    const container = document.getElementById('dadosCliente');

    // condicional para verificar os dados
    if (dados.nome && dados.email && dados.cidade && dados.ajuda && dados.telefone) {
        container.innerHTML = ` 
            <table border="1">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>E-mail</th>
                        <th>Telefone</th>
                        <th>Cidade</th>
                        <th>Serviço</th>
                    </tr>
                </thead>        

                <tbody>
                    <tr>
                        <td>${dados.nome}</td>
                        <td>${dados.email}</td>
                        <td>${dados.telefone}</td>
                        <td>${dados.cidade}</td>
                        <td>${dados.ajuda}</td>
                    </tr>
                </tbody>
            </table>
        ` ;

    } else {
        container.innerHTML = '<p>Algum dado está invalido</p>';
    }
    
}

// chama a função exibir dados quando a página carrega
window.onload = exibirDados;