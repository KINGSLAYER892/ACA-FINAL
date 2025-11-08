document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".navbar a");
  const sections = document.querySelectorAll(".section");

  const qualityForm = document.getElementById('qualityForm');
  const resultadoDiv = document.getElementById('resultado');
  const progresoCalidad = document.getElementById('progresoCalidad');
  const barraCalidad = document.getElementById('barraCalidad');

  // Función para determinar color según valor de la métrica
  const colorMetrica = valor => {
    if (valor < 2) return '#e53935';       // Nefasto
    else if (valor < 4) return '#fb8c00';  // Deficiente
    else if (valor < 7) return '#9ccc65';  // Medio
    return '#43a047';                       // Bueno
  };

  // Función para generar comentario
  const generarComentario = (nombre, valor) => {
    if(valor < 2) return `${nombre}: Nefasto, se debe mejorar urgentemente.`;
    else if(valor < 4) return `${nombre}: Deficiente, se debe mejorar.`;
    else if(valor < 7) return `${nombre}: Medio, se debe tener en cuenta y mejorar si es posible.`;
    else return `${nombre}: Bueno, mantener la calidad.`;
  };

  // Función para reiniciar evaluación
  const resetEvaluacion = () => {
    if (qualityForm) qualityForm.reset();
    if (resultadoDiv) resultadoDiv.innerHTML = '';
    if (barraCalidad) barraCalidad.style.display = 'none';
    if (progresoCalidad) {
      progresoCalidad.style.width = '0%';
      progresoCalidad.textContent = '';
    }
  };

  // Función para actualizar todo en tiempo real
  const actualizarResultados = () => {
    const proyecto = qualityForm.proyecto.value || "Proyecto sin nombre";
    const legibilidad = parseFloat(qualityForm.legibilidad.value) || 0;
    const modularidad = parseFloat(qualityForm.modularidad.value) || 0;
    const seguridad = parseFloat(qualityForm.seguridad.value) || 0;
    const eficiencia = parseFloat(qualityForm.eficiencia.value) || 0;
    const pruebas = parseFloat(qualityForm.pruebas.value) || 0;

    const pesos = {
      legibilidad: 0.2,
      modularidad: 0.2,
      seguridad: 0.25,
      eficiencia: 0.2,
      pruebas: 0.15
    };

    const puntuacion = (
      legibilidad * pesos.legibilidad +
      modularidad * pesos.modularidad +
      seguridad * pesos.seguridad +
      eficiencia * pesos.eficiencia +
      pruebas * pesos.pruebas
    );

    const porcentaje = (puntuacion / 10) * 100;

    // Mostrar barra de progreso
    barraCalidad.style.display = 'block';
    progresoCalidad.style.width = `${porcentaje}%`;

    // Determinar resultado global
    let mensajeGlobal = '';
    if(puntuacion >= 8){
      mensajeGlobal = 'Excelente';
      progresoCalidad.style.backgroundColor = '#4caf50';
    } else if(puntuacion >= 6){
      mensajeGlobal = 'Buena';
      progresoCalidad.style.backgroundColor = '#8bc34a';
    } else if(puntuacion >= 4){
      mensajeGlobal = 'Regular';
      progresoCalidad.style.backgroundColor = '#ffc107';
    } else {
      mensajeGlobal = 'Deficiente';
      progresoCalidad.style.backgroundColor = '#f44336';
    }
    progresoCalidad.textContent = `${porcentaje.toFixed(1)}%`;

    // Comentarios individuales con colores
    const metricas = [
      {nombre: 'Legibilidad', valor: legibilidad},
      {nombre: 'Modularidad', valor: modularidad},
      {nombre: 'Seguridad', valor: seguridad},
      {nombre: 'Eficiencia', valor: eficiencia},
      {nombre: 'Pruebas', valor: pruebas}
    ];

    let comentariosHTML = '';
    metricas.forEach(m => {
      const color = colorMetrica(m.valor);
      comentariosHTML += `<p style="color:${color}; font-weight:bold;">${generarComentario(m.nombre, m.valor)}</p>`;
    });

    resultadoDiv.innerHTML = `
      El proyecto <b>${proyecto}</b> ha sido calificado bajo las métricas:
      <b>Legibilidad, Modularidad, Seguridad, Eficiencia, Pruebas</b> 
      y ha resultado ser <b>${mensajeGlobal} (${puntuacion.toFixed(2)}/10)</b>.<br><br>
      Comentarios individuales por métricas:<br>
      ${comentariosHTML}
    `;
  };

  // Actualizar resultados cada vez que cambie algún input
  if (qualityForm) {
    qualityForm.querySelectorAll("input").forEach(input => {
      input.addEventListener("input", actualizarResultados);
    });
  }

  // Navegación entre secciones
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      resetEvaluacion(); // Limpiar evaluación al cambiar de sección

      const target = link.getAttribute("data-section");
      sections.forEach(sec => sec.classList.remove("active"));
      document.getElementById(target).classList.add("active");

      links.forEach(l => l.classList.remove("active-link"));
      link.classList.add("active-link");
    });
  });

  // Reiniciar evaluación al cargar la página
  resetEvaluacion();

  // Mantener la página en la parte superior al recargar
  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  };
});
