// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

function contactForm() {
    var formulario = document.getElementById('meuFormulario');
    var dadosDoFormulario = new FormData(formulario);
    
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://santibene.com/mailer/contactBeniago.php', true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState == 4) {
            if (xhr.status == 200) {
                alert("Sua mensagem foi enviada!");
                console.log("OK");
            } else {
                console.log("KO");
                alert("Erro ao enviar mensagem, tente novamente!")
            }
        }
        setTimeout(function() {
                console.log(xhr.status);
            }, 10000);
        document.querySelector("[data-form-btn]").setAttribute("disabled", "");
        formulario.reset();
    };

    // Envio dos dados do formulário
    xhr.send(dadosDoFormulario);
}

function orcamentoForm() {
    var formulario = document.getElementById('meuFormulario');
    var dadosDoFormulario = new FormData(formulario);

    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://santibene.com/mailer/orcamentoBeniago.php', true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState == 4) {
            if (xhr.status == 200) {
                //alert("Seu pedido de Orçamento foi enviado!");
                alert("Seu pedido de Orçamento foi enviado!");
            } else {
                //alert("Erro ao enviar pedido de Orçamento, tente mais tarde!");
                console.log("KO");
                alert("Erro ao enviar mensagem, tente novamente!")
            }

            // Exibe a mensagem por 10 segundos
            setTimeout(function() {
                console.log(xhr.status);
            }, 10000);
        }
        document.querySelector("[data-form-btn]").setAttribute("disabled", "");
        formulario.reset();
    };

    // Envio dos dados do formulário
    xhr.send(dadosDoFormulario);
}