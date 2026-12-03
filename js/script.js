
// Validação de número de telefone

const telefoneInput = document.getElementById('tel');
const form = document.getElementById('meuFormulario');

telefoneInput.addEventListener('input', (e) => {
    let valor = e.target.value
        // remove se não for número
        .replace(/\D/g, '')
        // Limita a 11 números (2 DDD + 9 telefone)
        .slice(0, 11);

    // adiciona parênteses e espaço
    valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
    // adiciona hífen
    valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');

    e.target.value = valor;
});

form.addEventListener('submit', (e) => {
    const apenasNumeros = telefoneInput.value.replace(/\D/g, '');

    // Exige entre 10 e 11 números
    if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
        e.preventDefault();
        alert('Digite um telefone válido.');
    }
});