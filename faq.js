const items = document.querySelectorAll('.faq-item');

items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const icon = item.querySelector('i');

    function activate() {
        items.forEach(i => {
            if (i !== item) {
                i.classList.remove('active');
                i.querySelector('i').className = 'ph ph-plus';
            }
        });

        item.classList.add('active');
        icon.className = 'ph ph-minus';
    }

    function deactivate() {
        item.classList.remove('active');
        icon.className = 'ph ph-plus';
    }

    // Click toggle
    question.addEventListener('click', () => {
        if (item.classList.contains('active')) {
            deactivate();   // minus clicked → close
        } else {
            activate();     // plus clicked → open
        }
    });

    // Hover (only opens, never force close)
    question.addEventListener('mouseenter', () => {
        if (!item.classList.contains('active')) {
            activate();
        }
    });
});