// Mapeamento de gestores e setores
const gestoresESetores = {
    "Carlos Eduardo": "Tecnologia da Informação",
    "Fernanda Lima": "Recursos Humanos",
    "Rafael Costa": "Financeiro",
    "Juliana Almeida": "Marketing Digital",
    "Marcos Vinícius": "Operações",
    "Patrícia Santos": "Atendimento ao Cliente",
    "Outro": "Outro"
};

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do formulário
    const form = document.getElementById('userForm');
    const selectGestor = document.getElementById('responsible');
    const inputSetor = document.getElementById('sector');
    const inputEmail = document.getElementById('email');
    const btnLimpar = document.querySelector('button[type="reset"]');
    
    // Elementos do modal
    const modal = document.getElementById('confirmModal');
    const btnConfirmar = document.getElementById('confirmBtn');
    const btnCancelar = document.getElementById('cancelBtn');
    let formSubmitting = false;
    
    // Função para limpar todos os campos
    function limparCampos() {
        // Reseta o formulário
        form.reset();
        
        // Limpa o valor do setor
        inputSetor.value = '';
        
        // Força o evento change para garantir que o setor seja atualizado
        selectGestor.dispatchEvent(new Event('change'));
    }
    
    // Adiciona o evento de clique ao botão Limpar
    btnLimpar.addEventListener('click', limparCampos);
    
    // Adiciona um ouvinte de evento para mudanças no select
    selectGestor.addEventListener('change', function() {
        const gestorSelecionado = this.value;
        
        // Atualiza o valor do setor com base no gestor selecionado
        if (gestorSelecionado in gestoresESetores) {
            inputSetor.value = gestoresESetores[gestorSelecionado];
        } else {
            inputSetor.value = '';
        }
    });
    
    // Dispara o evento change para preencher o setor inicial se já houver um valor selecionado
    if (selectGestor.value) {
        selectGestor.dispatchEvent(new Event('change'));
    }

    // Evento de envio do formulário
    form.addEventListener('submit', function(e) {
        // Previne o comportamento padrão do formulário
        e.preventDefault();
        
        // Verifica se já está processando o envio
        if (formSubmitting) return false;
        
        // Mostra o modal de confirmação
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Impede rolagem da página
        
        // Retorna false para garantir que o formulário não seja enviado
        return false;
    });
    
    // Confirmação do envio
    btnConfirmar.addEventListener('click', function(e) {
        e.preventDefault(); // Previne qualquer comportamento padrão
        
        if (formSubmitting) return false;
        
        formSubmitting = true;
        
        // Simulando envio (remova isso na implementação real)
        setTimeout(() => {
            // Fecha o modal
            modal.classList.remove('show');
            document.body.style.overflow = '';
            
            // Mostra mensagem de sucesso
            alert('Chamado enviado com sucesso!');
            
            // Limpa os erros antes de resetar o formulário
            inputEmail.classList.remove('touched');
            inputEmail.setCustomValidity('');
            
            // Reseta o formulário
            limparCampos();
            
            // Reseta a flag de envio
            formSubmitting = false;
        }, 500);
    });
    
    // Cancelamento do envio
    btnCancelar.addEventListener('click', function() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    });
    
    // Fechar o modal ao clicar fora do conteúdo
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
    
    // Fechar o modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
});
