document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let name = document.getElementById('name').value;
    let message = document.getElementById('message').value;
    let phone = '5541996989493';
    let url = `https://wa.me/${phone}?text=${encodeURIComponent('Nome: ' + name + '\nMensagem: ' + message)}`;
    window.open(url, '_blank');
});
