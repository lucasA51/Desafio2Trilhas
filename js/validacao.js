/* Validação dos campos Data de nascimento e CPF */

const formulario = document.getElementById("formulario-inscricao");
const campoDataNascimento = document.getElementById("data-nascimento");
const campoCpf = document.getElementById("cpf");

/* Mensagens de erro */
function mostrarErro(campo, mensagem) {
  const erro = document.getElementById(`${campo.id}-erro`);
  erro.textContent = mensagem;
  erro.hidden = false;
  campo.setAttribute("aria-invalid", "true");
}

function limparErro(campo) {
  const erro = document.getElementById(`${campo.id}-erro`);
  erro.textContent = "";
  erro.hidden = true;
  campo.removeAttribute("aria-invalid");
}

/* Data de nascimento */
function ehBissexto(ano) {
  return (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
}

function diasNoMes(mes, ano) {
  if (mes === 2) {
    return ehBissexto(ano) ? 29 : 28;
  }
  if ([4, 6, 9, 11].includes(mes)) {
    return 30;
  }
  return 31;
}

function erroDataNascimento(valor) {
  if (valor === "") {
    return "Informe a data de nascimento.";
  }

  const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) {
    return "Use o formato dd/mm/aaaa.";
  }

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  // Valida datas inseridas
  if (mes < 1 || mes > 12 || dia < 1 || dia > diasNoMes(mes, ano)) {
    return "Essa data não existe.";
  }

  // Valida Formatação
  const hoje = new Date();
  const dataDigitada = ano * 10000 + mes * 100 + dia;
  const dataDeHoje =
    hoje.getFullYear() * 10000 + (hoje.getMonth() + 1) * 100 + hoje.getDate();
  if (dataDigitada > dataDeHoje) {
    return "A data de nascimento não pode estar no futuro.";
  }

  return "";
}

/* CPF */

// Calcula um dígito verificador: d_i * (tamanho + 1 - i)
function calcularDigitoCpf(numeros) {
  let soma = 0;
  for (let i = 0; i < numeros.length; i++) {
    soma += Number(numeros[i]) * (numeros.length + 1 - i);
  }
  const resto = (soma * 10) % 11;
  return resto === 10 ? 0 : resto;
}

// Validação campo vazio
function erroCpf(valor) {
  if (valor === "") {
    return "Informe o CPF.";
  }

  // Validação caracteres
  if (/[^\d.\-\s]/.test(valor)) {
    return "O CPF deve ter apenas números.";
  }

  const numeros = valor.replace(/\D/g, "");
  if (numeros.length !== 11) {
    return "O CPF precisa ter 11 números.";
  }

  // Validação números iguais
  if (/^(\d)\1{10}$/.test(numeros)) {
    return "CPF inválido. Confira os números digitados.";
  }

  // Validção dois últimos digitos
  const digito1 = calcularDigitoCpf(numeros.slice(0, 9));
  const digito2 = calcularDigitoCpf(numeros.slice(0, 10));
  if (digito1 !== Number(numeros[9]) || digito2 !== Number(numeros[10])) {
    return "CPF inválido. Confira os números digitados.";
  }

  return "";
}

/* Ligando as regras aos campos */

const regras = [
  { campo: campoDataNascimento, validar: erroDataNascimento },
  { campo: campoCpf, validar: erroCpf },
];

function validarCampo(regra) {
  const mensagem = regra.validar(regra.campo.value.trim());
  if (mensagem) {
    mostrarErro(regra.campo, mensagem);
    return false;
  }
  limparErro(regra.campo);
  return true;
}

regras.forEach((regra) => {
  // Valida se valor foi digitado
  regra.campo.addEventListener("blur", () => {
    if (regra.campo.value.trim() !== "") {
      validarCampo(regra);
    }
  });

  // Sinaliza valor invalido
  regra.campo.addEventListener("input", () => {
    if (regra.campo.hasAttribute("aria-invalid")) {
      validarCampo(regra);
    }
  });
});

// Verifica preecnhimento de todos os campos
formulario.addEventListener("submit", (evento) => {
  const camposComErro = regras.filter((regra) => !validarCampo(regra));
  if (camposComErro.length > 0) {
    evento.preventDefault();
    camposComErro[0].campo.focus();
  }
});
