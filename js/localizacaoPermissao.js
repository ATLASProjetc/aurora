const mover = document.getElementsByClassName('btn-secondary');

for (let btn of mover) {
  btn.addEventListener('click', () => {
    window.location.href = '../html/inicio.html';
  });
}