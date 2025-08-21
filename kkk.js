
const usuarioCorrecto = "admin";
const passwordCorrecto = "1234";
let intentos = 3;

let registros = [];


let loginBox = document.getElementById("loginBox");
let formBox = document.getElementById("formBox");
let lista = document.getElementById("lista");


function login() {
  let usuario = document.getElementById("usuario").value;
  let password = document.getElementById("password").value;
  let mensaje = document.getElementById("mensaje");

  if (intentos > 0) { 
    if (usuario === usuarioCorrecto && password === passwordCorrecto) {
      mensaje.style.color = "green";
      mensaje.textContent = "✅ Bienvenido!";
      loginBox.style.display = "none";
      formBox.style.display = "block"; 
    } else {
      intentos--;
      if (intentos > 0) {
        mensaje.style.color = "red";
        mensaje.textContent = "❌ Incorrecto. Intentos restantes: " + intentos;
      } else {
        mensaje.style.color = "red";
        mensaje.textContent = "🚫 Usuario bloqueado.";
        document.getElementById("usuario").disabled = true;
        document.getElementById("password").disabled = true;
      }
    }
  }
}


function registrar() {
  let nombre = document.getElementById("nombre").value;
  let asignatura = document.getElementById("asignatura").value;

  if (nombre === "" || asignatura === "") { 
    alert("⚠️ Debe llenar todos los campos");
    return;
  }

 
  registros.push({nombre: nombre, asignatura: asignatura});

 
  document.getElementById("nombre").value = "";
  document.getElementById("asignatura").value = "";

  
  mostrarRegistros();
}


function mostrarRegistros() {
  lista.innerHTML = ""; 
  for (let i = 0; i < registros.length; i++) { 
    let li = document.createElement("li");
    li.textContent = "👤 " + registros[i].nombre + " - 📚 " + registros[i].asignatura;
    lista.appendChild(li);
  }
}
