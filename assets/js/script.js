// Dados de exemplo para simulação
let salas = JSON.parse(localStorage.getItem('salas')) || [];
let colaboradores = JSON.parse(localStorage.getItem('colaboradores')) || [];
let agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

// Inicializar dados de exemplo se não existirem
function inicializarDados() {
    if (salas.length === 0) {
        salas = [
            {
                id: 1,
                numero: '101',
                capacidade: 30,
                recursos: ['projetor', 'ar-condicionado'],
                observacoes: 'Sala de aula padrão',
                status: 'disponivel'
            },
            {
                id: 2,
                numero: '201',
                capacidade: 25,
                recursos: ['computadores', 'internet'],
                observacoes: 'Laboratório de informática',
                status: 'disponivel'
            },
            {
                id: 3,
                numero: '301',
                capacidade: 100,
                recursos: ['projetor', 'som', 'palco'],
                observacoes: 'Auditório principal',
                status: 'disponivel'
            }
        ];
        localStorage.setItem('salas', JSON.stringify(salas));
    }

    if (colaboradores.length === 0) {
        colaboradores = [
            {
                id: 1,
                nome: 'Maria Silva',
                email: 'maria.silva@escola.com',
                departamento: 'docencia',
                cargo: 'Professora de Matemática',
                tipoAcesso: 'padrao',
                telefone: '(11) 99999-1111'
            },
            {
                id: 2,
                nome: 'João Santos',
                email: 'joao.santos@escola.com',
                departamento: 'coordenacao',
                cargo: 'Coordenador Pedagógico',
                tipoAcesso: 'admin',
                telefone: '(11) 99999-2222'
            }
        ];
        localStorage.setItem('colaboradores', JSON.stringify(colaboradores));
    }
}

// Funções de Login
function showAdminLogin() {
    document.getElementById('userSelection').style.display = 'none';
    document.getElementById('selectionDivider').style.display = 'none';
    document.getElementById('adminLogin').style.display = 'block';
}

function showUserLogin() {
    document.getElementById('userSelection').style.display = 'none';
    document.getElementById('selectionDivider').style.display = 'none';
    document.getElementById('userLogin').style.display = 'block';
}

function showUserSelection() {
    document.getElementById('userSelection').style.display = 'block';
    document.getElementById('selectionDivider').style.display = 'block';
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('userLogin').style.display = 'none';
}

function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    alertContainer.appendChild(alert);
    
    // Auto-remove após 5 segundos
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}

// Login Functions
document.addEventListener('DOMContentLoaded', function() {
    inicializarDados();
    
    // Verificar se está na página de login
    const formAdminLogin = document.getElementById('formAdminLogin');
    const formUserLogin = document.getElementById('formUserLogin');
    
    if (formAdminLogin) {
        formAdminLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('adminEmail').value;
            const password = document.getElementById('adminPassword').value;
            
            // Simulação de login - em produção, isso seria uma chamada API
            if (email && password) {
                showAlert('Login realizado com sucesso! Redirecionando...', 'success');
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 1500);
            } else {
                showAlert('Por favor, preencha todos os campos.', 'danger');
            }
        });
    }
    
    if (formUserLogin) {
        formUserLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('userEmail').value;
            const password = document.getElementById('userPassword').value;
            
            // Simulação de login
            if (email && password) {
                showAlert('Login realizado com sucesso! Redirecionando...', 'success');
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 1500);
            } else {
                showAlert('Por favor, preencha todos os campos.', 'danger');
            }
        });
    }
    
    // Carregar dados nas páginas específicas
    if (window.location.pathname.includes('cadastrar.html')) {
        carregarSalasCadastradas();
        carregarColaboradoresCadastrados();
        configurarFormulariosCadastro();
    }
    
    if (window.location.pathname.includes('agendar.html')) {
        carregarSalasDisponiveis();
        carregarMeusAgendamentos();
        configurarFiltrosAgendamento();
    }
    
    if (window.location.pathname.includes('relatorios.html')) {
        carregarDadosRelatorios();
        configurarGraficos();
    }
    
    if (window.location.pathname.includes('home.html')) {
        atualizarDashboard();
    }
});

// Funções para Cadastrar.html
function configurarFormulariosCadastro() {
    const formSala = document.getElementById('formCadastroSala');
    const formColaborador = document.getElementById('formCadastroColaborador');
    
    if (formSala) {
        formSala.addEventListener('submit', function(e) {
            e.preventDefault();
            cadastrarSala();
        });
    }
    
    if (formColaborador) {
        formColaborador.addEventListener('submit', function(e) {
            e.preventDefault();
            cadastrarColaborador();
        });
    }
}

function cadastrarSala() {
    const numeroSala = document.getElementById('numeroSala').value;
    const capacidade = document.getElementById('capacidade').value;
    const observacoes = document.getElementById('observacoes').value;
    
    // Coletar recursos selecionados
    const recursos = [];
    if (document.getElementById('projetor').checked) recursos.push('projetor');
    if (document.getElementById('ar-condicionado').checked) recursos.push('ar-condicionado');
    if (document.getElementById('computadores').checked) recursos.push('computadores');
    if (document.getElementById('internet').checked) recursos.push('internet');
    if (document.getElementById('som').checked) recursos.push('som');
    if (document.getElementById('quadro-branco').checked) recursos.push('quadro-branco');
    
    if (!numeroSala || !capacidade) {
        showAlert('Por favor, preencha todos os campos obrigatórios.', 'warning');
        return;
    }
    
    // Verificar se a sala já existe
    const salaExistente = salas.find(sala => sala.numero === numeroSala);
    if (salaExistente) {
        showAlert('Esta sala já está cadastrada no sistema.', 'warning');
        return;
    }
    
    const novaSala = {
        id: Date.now(),
        numero: numeroSala,
        capacidade: parseInt(capacidade),
        recursos: recursos,
        observacoes: observacoes,
        status: 'disponivel'
    };
    
    salas.push(novaSala);
    localStorage.setItem('salas', JSON.stringify(salas));
    
    showAlert(`Sala ${numeroSala} cadastrada com sucesso!`, 'success');
    document.getElementById('formCadastroSala').reset();
    carregarSalasCadastradas();
}

function cadastrarColaborador() {
    const nome = document.getElementById('nomeColaborador').value;
    const email = document.getElementById('emailColaborador').value;
    const departamento = document.getElementById('departamento').value;
    const cargo = document.getElementById('cargo').value;
    const telefone = document.getElementById('telefone').value;
    const tipoAcesso = document.querySelector('input[name="tipoAcesso"]:checked').value;
    
    if (!nome || !email || !departamento || !cargo) {
        showAlert('Por favor, preencha todos os campos obrigatórios.', 'warning');
        return;
    }
    
    // Verificar se o email já existe
    const emailExistente = colaboradores.find(colab => colab.email === email);
    if (emailExistente) {
        showAlert('Este e-mail já está cadastrado no sistema.', 'warning');
        return;
    }
    
    const novoColaborador = {
        id: Date.now(),
        nome: nome,
        email: email,
        departamento: departamento,
        cargo: cargo,
        telefone: telefone,
        tipoAcesso: tipoAcesso
    };
    
    colaboradores.push(novoColaborador);
    localStorage.setItem('colaboradores', JSON.stringify(colaboradores));
    
    showAlert(`Colaborador ${nome} cadastrado com sucesso!`, 'success');
    document.getElementById('formCadastroColaborador').reset();
    carregarColaboradoresCadastrados();
}

function carregarSalasCadastradas() {
    const tbody = document.getElementById('listaSalas');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    salas.forEach(sala => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>Sala ${sala.numero}</td>
            <td>${sala.capacidade} pessoas</td>
            <td><span class="badge badge-status status-${sala.status}">${sala.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="excluirSala(${sala.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function carregarColaboradoresCadastrados() {
    const tbody = document.getElementById('listaColaboradores');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    colaboradores.forEach(colab => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${colab.nome}</td>
            <td>${colab.departamento}</td>
            <td>${colab.cargo}</td>
            <td><span class="badge ${colab.tipoAcesso === 'admin' ? 'bg-warning' : 'bg-info'}">${colab.tipoAcesso}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="excluirColaborador(${colab.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function excluirSala(id) {
    if (confirm('Tem certeza que deseja excluir esta sala?')) {
        salas = salas.filter(sala => sala.id !== id);
        localStorage.setItem('salas', JSON.stringify(salas));
        carregarSalasCadastradas();
        showAlert('Sala excluída com sucesso!', 'success');
    }
}

function excluirColaborador(id) {
    if (confirm('Tem certeza que deseja excluir este colaborador?')) {
        colaboradores = colaboradores.filter(colab => colab.id !== id);
        localStorage.setItem('colaboradores', JSON.stringify(colaboradores));
        carregarColaboradoresCadastrados();
        showAlert('Colaborador excluído com sucesso!', 'success');
    }
}

// Funções para Agendar.html
function configurarFiltrosAgendamento() {
    const formFiltros = document.getElementById('formFiltros');
    if (formFiltros) {
        formFiltros.addEventListener('submit', function(e) {
            e.preventDefault();
            carregarSalasDisponiveis();
        });
    }
}

function carregarSalasDisponiveis() {
    const container = document.getElementById('listaSalasDisponiveis');
    const contador = document.getElementById('contadorSalas');
    if (!container) return;
    
    // Aplicar filtros
    const data = document.getElementById('dataAgendamento').value;
    const periodo = document.getElementById('periodo').value;
    const capacidadeMinima = document.getElementById('capacidadeMinima').value;
    
    let salasFiltradas = salas.filter(sala => sala.status === 'disponivel');
    
    if (capacidadeMinima) {
        salasFiltradas = salasFiltradas.filter(sala => sala.capacidade >= parseInt(capacidadeMinima));
    }
    
    container.innerHTML = '';
    
    if (salasFiltradas.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-door-closed fa-3x text-muted mb-3"></i>
                <p class="text-muted">Nenhuma sala disponível com os filtros selecionados.</p>
            </div>
        `;
    } else {
        salasFiltradas.forEach(sala => {
            const card = document.createElement('div');
            card.className = 'col-md-6 mb-3';
            card.innerHTML = `
                <div class="room-card">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="mb-0">Sala ${sala.numero}</h5>
                        <span class="badge bg-primary">${sala.capacidade} pessoas</span>
                    </div>
                    <div class="room-features">
                        ${sala.recursos.map(recurso => 
                            `<span class="feature-badge">${recurso}</span>`
                        ).join('')}
                    </div>
                    <p class="text-muted small mb-3">${sala.observacoes}</p>
                    <button class="btn btn-primary w-100" onclick="abrirModalAgendamento(${sala.id})">
                        <i class="fas fa-calendar-plus me-2"></i>Agendar Sala
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    }
    
    if (contador) {
        contador.textContent = `${salasFiltradas.length} salas encontradas`;
    }
}

function abrirModalAgendamento(salaId) {
    const sala = salas.find(s => s.id === salaId);
    if (!sala) return;
    
    document.getElementById('salaId').value = salaId;
    document.getElementById('salaSelecionada').textContent = `Sala ${sala.numero} - ${sala.capacidade} pessoas`;
    
    // Definir data mínima como hoje
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('dataReserva').min = hoje;
    
    const modal = new bootstrap.Modal(document.getElementById('modalAgendamento'));
    modal.show();
}

function confirmarAgendamento() {
    const salaId = parseInt(document.getElementById('salaId').value);
    const dataReserva = document.getElementById('dataReserva').value;
    const periodoReserva = document.querySelector('input[name="periodoReserva"]:checked').value;
    const finalidade = document.getElementById('finalidade').value;
    const participantes = document.getElementById('participantes').value;
    
    if (!dataReserva || !periodoReserva || !finalidade) {
        showAlert('Por favor, preencha todos os campos obrigatórios.', 'warning');
        return;
    }
    
    const sala = salas.find(s => s.id === salaId);
    if (!sala) return;
    
    const novoAgendamento = {
        id: Date.now(),
        salaId: salaId,
        salaNumero: sala.numero,
        data: dataReserva,
        periodo: periodoReserva,
        finalidade: finalidade,
        participantes: participantes ? parseInt(participantes) : null,
        colaborador: 'Administrador', // Em produção, pegar do usuário logado
        status: 'confirmado'
    };
    
    agendamentos.push(novoAgendamento);
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
    
    showAlert(`Sala ${sala.numero} agendada com sucesso para ${formatarData(dataReserva)} no período da ${periodoReserva}!`, 'success');
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalAgendamento'));
    modal.hide();
    
    carregarMeusAgendamentos();
}

function carregarMeusAgendamentos() {
    const container = document.getElementById('listaMeusAgendamentos');
    if (!container) return;
    
    const meusAgendamentos = agendamentos.filter(ag => ag.colaborador === 'Administrador')
                                       .sort((a, b) => new Date(b.data) - new Date(a.data))
                                       .slice(0, 5);
    
    if (meusAgendamentos.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">Nenhum agendamento encontrado.</p>';
        return;
    }
    
    container.innerHTML = '';
    meusAgendamentos.forEach(agendamento => {
        const div = document.createElement('div');
        div.className = 'mb-3 p-3 border rounded';
        div.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <h6 class="mb-1">Sala ${agendamento.salaNumero}</h6>
                    <small class="text-muted">${formatarData(agendamento.data)} - ${agendamento.periodo}</small>
                    <p class="mb-1 small">${agendamento.finalidade}</p>
                </div>
                <button class="btn btn-sm btn-outline-danger" onclick="cancelarAgendamento(${agendamento.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

function cancelarAgendamento(agendamentoId) {
    if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
        agendamentos = agendamentos.filter(ag => ag.id !== agendamentoId);
        localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
        carregarMeusAgendamentos();
        showAlert('Agendamento cancelado com sucesso!', 'success');
    }
}

// Funções para Relatorios.html
function carregarDadosRelatorios() {
    const tbody = document.getElementById('tabelaAgendamentos');
    if (!tbody) return;
    
    const agendamentosRecentes = [...agendamentos]
        .sort((a, b) => new Date(b.data) - new Date(a.data))
        .slice(0, 10);
    
    tbody.innerHTML = '';
    agendamentosRecentes.forEach(ag => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${formatarData(ag.data)}</td>
            <td>Sala ${ag.salaNumero}</td>
            <td>${ag.colaborador}</td>
            <td>${ag.periodo}</td>
            <td>${ag.finalidade}</td>
        `;
        tbody.appendChild(tr);
    });
}

function configurarGraficos() {
    const ctx = document.getElementById('graficoPeriodo');
    if (!ctx) return;
    
    // Dados de exemplo para o gráfico
    
const data = {
    labels: ['Manhã', 'Tarde', 'Noite', 'Integral', 'Evento Especial'],
    datasets: [{
        data: [32, 41, 18, 6, 3], // distribuído e mais bonito
        backgroundColor: ['#2563eb', '#16a34a', '#0ea5e9', '#9333ea', '#f59e0b'],
        borderWidth: 2,
        borderColor: '#fff'
    }]
};

    new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Funções para Home.html
function atualizarDashboard() {
    // Atualizar contadores
    const salasDisponiveis = salas.filter(s => s.status === 'disponivel').length;
    const agendamentosHoje = agendamentos.filter(ag => 
        ag.data === new Date().toISOString().split('T')[0]
    ).length;
    const colaboradoresAtivos = colaboradores.length;
    
    // Calcular taxa de ocupação (exemplo)
    const taxaOcupacao = Math.min(87, Math.floor((agendamentosHoje / salas.length) * 100));
    
    // Atualizar elementos se existirem
    const elementos = [
        { selector: '.stat-card:nth-child(1) .stat-number', value: salasDisponiveis },
        { selector: '.stat-card:nth-child(2) .stat-number', value: agendamentosHoje },
        { selector: '.stat-card:nth-child(3) .stat-number', value: colaboradoresAtivos },
        { selector: '.stat-card:nth-child(4) .stat-number', value: `${taxaOcupacao}%` }
    ];
    
    elementos.forEach(item => {
        const element = document.querySelector(item.selector);
        if (element) {
            element.textContent = item.value;
        }
    });
}

// Funções utilitárias
function formatarData(dataString) {
    const data = new Date(dataString + 'T00:00:00');
    return data.toLocaleDateString('pt-BR');
}

function formatarPeriodo(periodo) {
    const periodos = {
        'manha': 'Manhã (7h-12h)',
        'tarde': 'Tarde (13h-18h)',
        'noite': 'Noite (19h-22h)'
    };
    return periodos[periodo] || periodo;
}

// Exportar funções globais
window.showAdminLogin = showAdminLogin;
window.showUserLogin = showUserLogin;
window.showUserSelection = showUserSelection;
window.abrirModalAgendamento = abrirModalAgendamento;
window.confirmarAgendamento = confirmarAgendamento;
window.cancelarAgendamento = cancelarAgendamento;
window.excluirSala = excluirSala;
window.excluirColaborador = excluirColaborador;