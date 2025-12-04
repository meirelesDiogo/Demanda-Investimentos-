// Classe para representar um cliente e seu investimento
class InvestmentCalculator {
    constructor(nome, telefone, email, investimentoInicial, prazo) {
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
        this.investimentoInicial = investimentoInicial;
        this.prazo = prazo;
        this.taxaMensal = 0.02; // 2% ao mês
    }

    // Fórmula: M = P * (1 + i)^t
    // M = Montante Final
    // P = Investimento Inicial
    // i = Taxa de juros (2% = 0.02)
    // t = Tempo em meses
    calcularMontante() {
        return this.investimentoInicial * Math.pow(1 + this.taxaMensal, this.prazo);
    }

    // Ganho = Montante - Investimento Inicial
    calcularGanho() {
        return this.calcularMontante() - this.investimentoInicial;
    }

    // Retorna todos os dados formatados
    obterResultado() {
        const montante = this.calcularMontante();
        const ganho = this.calcularGanho();

        return {
            nome: this.nome,
            telefone: this.telefone,
            email: this.email,
            investimentoInicial: this.investimentoInicial,
            prazo: this.prazo,
            taxaMensal: this.taxaMensal * 100, // Converter para porcentagem
            montante: montante,
            ganho: ganho
        };
    }
}

// Formatador para valores monetários
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor);
}

// Event listener para o formulário
document.getElementById('investmentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obter dados do formulário
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();
    const investimentoInicial = parseFloat(document.getElementById('investimentoInicial').value);
    const prazo = parseInt(document.getElementById('prazo').value);

    // Validações
    if (!nome || !telefone || !email || !investimentoInicial || !prazo) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    if (investimentoInicial <= 0) {
        alert('O investimento inicial deve ser maior que zero.');
        return;
    }

    if (prazo <= 0) {
        alert('O prazo deve ser maior que zero.');
        return;
    }

    // Criar calculadora e calcular resultados
    const calculadora = new InvestmentCalculator(nome, telefone, email, investimentoInicial, prazo);
    const resultado = calculadora.obterResultado();

    // Preencher os resultados
    document.getElementById('resultNome').textContent = resultado.nome;
    document.getElementById('resultEmail').textContent = resultado.email;
    document.getElementById('resultTelefone').textContent = resultado.telefone;
    document.getElementById('resultInvestimento').textContent = formatarMoeda(resultado.investimentoInicial);
    document.getElementById('resultPrazo').textContent = `${resultado.prazo} mês${resultado.prazo > 1 ? 'es' : ''}`;
    document.getElementById('resultMontante').textContent = formatarMoeda(resultado.montante);
    document.getElementById('resultGanho').textContent = formatarMoeda(resultado.ganho);

    // Mostrar a seção de resultados e esconder o formulário
    document.querySelector('.form-section').style.display = 'none';
    document.getElementById('resultadoSection').style.display = 'block';

    // Scroll para os resultados
    setTimeout(() => {
        document.getElementById('resultadoSection').scrollIntoView({ behavior: 'smooth' });
    }, 100);
});

// Função para resetar o formulário e voltar ao início
function resetarFormulario() {
    document.getElementById('investmentForm').reset();
    document.querySelector('.form-section').style.display = 'block';
    document.getElementById('resultadoSection').style.display = 'none';

    setTimeout(() => {
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Adicionar máscara ao campo de telefone
document.getElementById('telefone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
        value = value.substring(0, 11);
    }
    
    if (value.length <= 2) {
        e.target.value = value;
    } else if (value.length <= 7) {
        e.target.value = `(${value.substring(0, 2)}) ${value.substring(2)}`;
    } else {
        e.target.value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7)}`;
    }
});

console.log('Sistema de Investimentos carregado com sucesso!');
