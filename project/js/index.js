
// فلترة المنتجات
function filterProduct(category) {
    // جلب جميع المنتجات
    const items = document.querySelectorAll('.main_card');

    items.forEach(item => {
        // إذا ضغطنا على الجميع او كان نوع المنتج يطابق الفئة المحددة
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.classList.remove('hide'); // اضهار
        } else {
            item.classList.add('hide'); // اخفاء
        }
    });
}

// تنسيق التحرك البطيئ
ScrollReveal().reveal('.title', { 
    delay: 220,      
    distance: '100px', 
    origin: 'bottom',   
    interval: 600,     
    duration: 1000    
});


ScrollReveal().reveal('.pictre', { 
    delay: 220,      
    distance: '100px', 
    origin: 'top',   
    interval: 600,     
    duration: 1000     
});

ScrollReveal().reveal('.main_card', { 
    delay: 300,        
    distance: '60px',  
    origin: 'bottom',  
    duration: 600,    
    interval: 300,     
    opacity: 0,        
    easing: 'ease-in-out' 
});