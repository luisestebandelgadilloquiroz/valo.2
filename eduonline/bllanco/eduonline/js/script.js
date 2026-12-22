let enrolledCount=0;let enrolledTotal=0;
const count=document.getElementById('cartCount'),total=document.getElementById('cartTotal');
const toastEl=document.getElementById('enrollToast');const toast=new bootstrap.Toast(toastEl,{delay:4500});
document.querySelectorAll('.btn-enroll').forEach(button=>{button.addEventListener('click',()=>{
 if(button.classList.contains('is-enrolled'))return;
 const course=button.dataset.course;const price=Number(button.dataset.price);
 enrolledCount++;enrolledTotal+=price;count.textContent=enrolledCount;total.textContent='Bs '+enrolledTotal.toLocaleString('es-BO');
 button.classList.add('is-enrolled');button.innerHTML='✓ Inscrito';button.setAttribute('aria-label','Inscrito en '+course);
 document.getElementById('toastMessage').innerHTML=`¡Excelente elección! Te inscribiste a <strong>${course}</strong> por <strong>Bs ${price}</strong>.<br>Inscripciones acumuladas: <strong>${enrolledCount}</strong> · Total acumulado: <strong>Bs ${enrolledTotal}</strong>.`;
 toast.show();
 });});
// Cierra el menú móvil al seleccionar un enlace.
document.querySelectorAll('#menu .dropdown-item, #menu .btn').forEach(link=>link.addEventListener('click',()=>{const menu=document.getElementById('menu');if(menu.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(menu).hide();}));