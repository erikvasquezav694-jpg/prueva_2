function agregarExperiencia() {
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Empresa" class="empresa">
        <input type="text" placeholder="Cargo" class="cargo">
        <textarea placeholder="Descripción" class="descripcion"></textarea>
    `;
    document.getElementById("experiencias").appendChild(div);
}

document.getElementById("foto").addEventListener("change", function(e){
    const reader = new FileReader();
    reader.onload = function(){
        document.getElementById("cvFoto").src = reader.result;
    }
    reader.readAsDataURL(e.target.files[0]);
});

function generarCV() {

    document.getElementById("cvNombre").innerText =
        nombre.value + " " + apellido.value;

    document.getElementById("cvDireccion").innerText = direccion.value;
    document.getElementById("cvTelefono").innerText =
        pais.value + " " + telefono.value;
    document.getElementById("cvEmail").innerText = email.value;
    document.getElementById("cvPerfil").innerText = perfil.value;
    document.getElementById("cvFormacion").innerText = formacion.value;
    document.getElementById("cvTecnicas").innerText = tecnicas.value;
    document.getElementById("cvBlandas").innerText = blandas.value;
    document.getElementById("cvIdiomas").innerText = idiomas.value;

    const experienciaDiv = document.getElementById("cvExperiencia");
    experienciaDiv.innerHTML = "";

    const empresas = document.querySelectorAll(".empresa");
    const cargos = document.querySelectorAll(".cargo");
    const descripciones = document.querySelectorAll(".descripcion");

    for (let i = 0; i < empresas.length; i++) {
        experienciaDiv.innerHTML += `
            <p><strong>${empresas[i].value}</strong></p>
            <p>${cargos[i].value}</p>
            <p>${descripciones[i].value}</p>
        `;
    }

    document.getElementById("cvPreview").style.fontFamily =
        fuente.value;

    document.getElementById("cvPreview").style.fontSize =
        tamano.value + "px";

    const opt = {
        margin: 0,
        filename: 'curriculum.pdf',
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'px', format: [1080,1080] }
    };

    html2pdf().set(opt).from(cvPreview).save();
}