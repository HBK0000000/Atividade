

document.addEventListener('DOMContentLoaded', function() {
    
    const comprarBtns = document.querySelectorAll('.pizza-card button');
    comprarBtns.forEach(function(btn) {
        btn.addEventListener('mouseenter', function() {
            btn.style.background = '#ff6600';
            btn.style.transform = 'scale(1.08)';
            btn.style.boxShadow = '0 2px 12px rgba(255, 102, 0, 0.2)';
        });
        btn.addEventListener('mouseleave', function() {
            btn.style.background = '';
            btn.style.transform = '';
            btn.style.boxShadow = '';
        });
    });
});
