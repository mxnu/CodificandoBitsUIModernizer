document.addEventListener('DOMContentLoaded', () => {
    modernizeLayout();
});

window.addEventListener('load', modernizeLayout);

function modernizeLayout() {
    // Evitar doble ejecución
    if (document.querySelector('.cb-modern-grid')) return;

    const contentDiv = document.querySelector('.entry-content');
    if (!contentDiv) return;

    // Detectar página
    const isCoursePage = window.location.href.includes('/curso/');
    if(isCoursePage) document.body.classList.add('cb-page-course');

    // 1. PRIMERO: Envolver el texto de los enlaces en un SPAN para controlar el z-index
    const links = contentDiv.querySelectorAll('p.lesson-item a');
    links.forEach(link => {
        // Si ya tiene span, lo ignoramos. Si no, envolvemos el texto.
        if (!link.querySelector('.lesson-text')) {
            const originalText = link.textContent;
            link.innerHTML = ''; // Limpiamos
            
            const span = document.createElement('span');
            span.className = 'lesson-text';
            span.textContent = originalText;
            
            link.appendChild(span);
        }
    });

    // 2. SEGUNDO: Crear el Grid (la lógica anterior)
    let currentGroup = [];
    const children = Array.from(contentDiv.children);

    children.forEach((child, index) => {
        if (child.tagName === 'P' && child.classList.contains('lesson-item')) {
            currentGroup.push(child);
        } else {
            if (currentGroup.length > 0) {
                wrapGroup(currentGroup, contentDiv);
                currentGroup = [];
            }
        }
        
        if (index === children.length - 1 && currentGroup.length > 0) {
            wrapGroup(currentGroup, contentDiv);
        }
    });

    document.body.classList.add('cb-modernized');
}

function wrapGroup(nodes, parent) {
    const wrapper = document.createElement('div');
    wrapper.className = 'cb-modern-grid';
    parent.insertBefore(wrapper, nodes[0]);
    nodes.forEach(node => wrapper.appendChild(node));
}