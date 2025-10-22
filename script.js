class Funcionario {
    // Atributo estático para gerar IDs únicos.
    static proximoId = 1;

    constructor(nome, idade, cargo, salario) {
        this._id = Funcionario.proximoId++;
        this._nome = nome;
        this._idade = idade;
        this._cargo = cargo;
        this._salario = salario;
    }

    // Getters (Métodos de acesso)
    getId() { return this._id; }
    getNome() { return this._nome; }
    getIdade() { return this._idade; }
    getCargo() { return this._cargo; }
    getSalario() { return this._salario; }

    // Setters (Métodos de acesso e alteração - Usados no Exercício 2)
    setNome(novoNome) { this._nome = novoNome; }
    setIdade(novaIdade) { this._idade = novaIdade; }
    setCargo(novoCargo) { this._cargo = novoCargo; }
    setSalario(novoSalario) { this._salario = novoSalario; }

    // Método toString() (Requisito do Exercício 1)
    toString() {
        return `ID: ${this._id}, Nome: ${this._nome}, Idade: ${this._idade}, Cargo: ${this._cargo}, Salário: R$ ${this._salario.toFixed(2)}`;
    }
}

// Array para armazenar os objetos da classe Funcionario (Requisito do Exercício 1)
const listaFuncionarios = []; 

// Referências ao DOM para Formulário e Tabela
const form = document.getElementById('funcionarioForm');
const tabelaBody = document.querySelector('#tabelaFuncionarios tbody');
const btnCadastrar = document.getElementById('btnCadastrar');

// Referências ao DOM para Relatórios (Exercício 4)
const ulSalarioAlto = document.getElementById('relatorio-salario-alto');
const pMediaSalarial = document.getElementById('relatorio-media-salarial');
const pCargosUnicos = document.getElementById('relatorio-cargos-unicos');
const pNomesMaiusculo = document.getElementById('relatorio-nomes-maiusculo');

/**
 * Função para limpar e renderizar a tabela, e chamar a geração de relatórios.
 * (Exercício 1 e 2)
 */
function exibirFuncionarios() {
    tabelaBody.innerHTML = ''; 

    listaFuncionarios.forEach(funcionario => {
        const novaLinha = tabelaBody.insertRow();
        novaLinha.setAttribute('data-id', funcionario.getId());
        
        // Dados do funcionário
        novaLinha.insertCell().textContent = funcionario.getNome();
        novaLinha.insertCell().textContent = funcionario.getIdade();
        novaLinha.insertCell().textContent = funcionario.getCargo();
        novaLinha.insertCell().textContent = `R$ ${funcionario.getSalario().toFixed(2)}`;

        // Célula para Ações (Exercício 2 e 3)
        const cellAcoes = novaLinha.insertCell();
        
        // Botão Editar usando uma ARROW FUNCTION (Função Lambda) no evento 'click'
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.addEventListener('click', () => { // Função lambda no evento de clique
            editarFuncionario(funcionario.getId());
        });
        cellAcoes.appendChild(btnEditar);

        // Botão Excluir usando uma ARROW FUNCTION (Função Lambda) no evento 'click'
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.addEventListener('click', () => { // Função lambda no evento de clique
            excluirFuncionario(funcionario.getId());
        });
        cellAcoes.appendChild(btnExcluir);
    });

    // Chama o gerador de relatórios após atualizar a lista
    gerarRelatorios();
}

/**
 * Exclui um funcionário da lista. (Exercício 2)
 * @param {number} id - O ID único do funcionário a ser excluído.
 */
function excluirFuncionario(id) {
    // Usa a ARROW FUNCTION (lambda) como callback para findIndex (Exercício 3)
    const indice = listaFuncionarios.findIndex(f => f.getId() === id);

    if (indice !== -1) {
        listaFuncionarios.splice(indice, 1);
        exibirFuncionarios();
        
        // Reseta o formulário caso o funcionário excluído estivesse em edição
        if (parseInt(document.getElementById('indiceEdicao').value) === id) {
             form.reset();
             document.getElementById('btnCadastrar').textContent = 'Cadastrar';
             document.getElementById('indiceEdicao').value = '-1';
        }
    }
}

/**
 * Carrega os dados de um funcionário para o formulário para edição. (Exercício 2)
 * @param {number} id - O ID único do funcionário a ser editado.
 */
function editarFuncionario(id) {
    // Usa a ARROW FUNCTION (lambda) como callback para find (Exercício 3)
    const funcionario = listaFuncionarios.find(f => f.getId() === id);

    if (funcionario) {
        // Carrega os dados no formulário
        document.getElementById('nome').value = funcionario.getNome();
        document.getElementById('idade').value = funcionario.getIdade();
        document.getElementById('cargo').value = funcionario.getCargo();
        document.getElementById('salario').value = funcionario.getSalario();

        // Armazena o ID no campo oculto
        document.getElementById('indiceEdicao').value = id;

        // Altera o texto do botão para indicar a ação de atualização
        document.getElementById('btnCadastrar').textContent = 'Atualizar';
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede o recarregamento da página

    // Captura os valores do formulário
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const cargo = document.getElementById('cargo').value;
    const salario = parseFloat(document.getElementById('salario').value);
    
    const idEdicao = parseInt(document.getElementById('indiceEdicao').value);

    if (nome && idade > 0 && cargo && salario > 0) {
        
        if (idEdicao !== -1) {
            // Busca o funcionário usando Arrow Function
            const funcionario = listaFuncionarios.find(f => f.getId() === idEdicao); 
            
            if (funcionario) {
                // Usa os métodos Set da classe Funcionario para atualizar os atributos
                funcionario.setNome(nome);
                funcionario.setIdade(idade);
                funcionario.setCargo(cargo);
                funcionario.setSalario(salario);
            }

            // Reseta o estado de edição
            document.getElementById('indiceEdicao').value = '-1';
            document.getElementById('btnCadastrar').textContent = 'Cadastrar';
            
        } else {
            // --- MODO CADASTRO (Exercício 1) ---
            const novoFuncionario = new Funcionario(nome, idade, cargo, salario);
            listaFuncionarios.push(novoFuncionario);
        }

        // Limpa o formulário e atualiza a tabela/relatórios
        form.reset();
        exibirFuncionarios();
    } else {
        alert("Por favor, preencha todos os campos corretamente.");
    }
});

function gerarRelatorios() {
    if (listaFuncionarios.length === 0) {
        ulSalarioAlto.innerHTML = '<li>Nenhum funcionário cadastrado.</li>';
        pMediaSalarial.textContent = 'Média: R$ 0.00';
        pCargosUnicos.textContent = 'Cargos: Nenhum.';
        pNomesMaiusculo.textContent = 'Nomes: Nenhum.';
        return;
    }

    // 1. Listar funcionários com salário maior que R$ 5000 (USANDO FILTER e MAP)
    const funcionariosSalarioAlto = listaFuncionarios
        .filter(f => f.getSalario() > 5000); // FILTER: Condição

    ulSalarioAlto.innerHTML = '';
    if (funcionariosSalarioAlto.length > 0) {
        funcionariosSalarioAlto.forEach(f => {
            const li = document.createElement('li');
            li.textContent = `${f.getNome()} - R$ ${f.getSalario().toFixed(2)}`;
            ulSalarioAlto.appendChild(li);
        });
    } else {
        ulSalarioAlto.innerHTML = '<li>Nenhum funcionário com salário maior que R$ 5000.</li>';
    }

    // 2. Mostrar a média salarial (USANDO REDUCE)
    const totalSalarios = listaFuncionarios
        .map(f => f.getSalario()) // MAP: Extrai os salários
        .reduce((total, salario) => total + salario, 0); // REDUCE: Soma todos os salários

    const mediaSalarial = totalSalarios / listaFuncionarios.length;
    pMediaSalarial.textContent = `Média: R$ ${mediaSalarial.toFixed(2)}`;

    // 3. Listar apenas os cargos únicos (USANDO MAP e new Set())
    const todosCargos = listaFuncionarios.map(f => f.getCargo()); // MAP: Extrai todos os cargos
    const cargosUnicos = [...new Set(todosCargos)]; // SET: Filtra valores únicos e transforma em Array

    pCargosUnicos.textContent = `Cargos: ${cargosUnicos.join(', ')}.`;

    // 4. Criar uma lista de nomes em maiúsculo (USANDO MAP)
    const nomesMaiusculos = listaFuncionarios
        .map(f => f.getNome().toUpperCase()); // MAP: Transforma os nomes

    pNomesMaiusculo.textContent = `Nomes: ${nomesMaiusculos.join(', ')}.`;
}

exibirFuncionarios();