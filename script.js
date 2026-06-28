document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ИНЕРЦИОННЫЙ КУРСОР НА REQUESTANIMATIONFRAME
    // ==========================================
    const dot = document.getElementById('custom-cursor');
    const outline = document.getElementById('custom-cursor-outline');

    let mouseX = 0, mouseY = 0;
    let outX = 0, outY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function renderCursor() {
        outX += (mouseX - outX) * 0.12;
        outY += (mouseY - outY) * 0.12;

        outline.style.left = outX + 'px';
        outline.style.top = outY + 'px';

        requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // Добавляем реакцию на все интерактивные цели
    document.querySelectorAll('.mag-target, .lab-tab-btn, .location-card').forEach(target => {
        target.addEventListener('mouseenter', () => document.body.classList.add('is-hovered'));
        target.addEventListener('mouseleave', () => document.body.classList.remove('is-hovered'));
    });


    // ==========================================
    // 2. СМУЗ-ПАРАЛЛАКС ДЛЯ ГЛАВНОГО ИЗОБРАЖЕНИЯ
    // ==========================================
    const parallaxImg = document.querySelector('.parallax-img');
    
    window.addEventListener('scroll', () => {
        let scrollPos = window.scrollY;
        if (window.innerWidth > 968) {
            parallaxImg.style.transform = `translateY(${scrollPos * 0.15}px)`;
        }
    });


    // ==========================================
    // 3. SCROLL REVEAL (ПЛАВНОЕ ПРОЯВЛЕНИЕ БЛОКОВ)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.85) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();


    // ==========================================
    // 4. ИНТЕРАКТИВНЫЕ ТАБЫ ДЛЯ ЛАБОРАТОРИИ
    // ==========================================
    const tabButtons = document.querySelectorAll('.lab-tab-btn');
    const tabContents = document.querySelectorAll('.lab-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            
            const activeContent = document.getElementById(`tab-${targetTab}`);
            activeContent.classList.add('active');
        });
    });


    // ==========================================
    // 5. КОНФИГУРАТОР ЦЕНЫ С КАРТОЧКАМИ ЛОКАЦИЙ
    // ==========================================
    const locationCards = document.querySelectorAll('.location-card');
    const complexityInputs = document.querySelectorAll('input[name="complexity"]');
    const areaSlider = document.getElementById('area-slider');
    const areaNum = document.getElementById('area-num');
    const priceTarget = document.getElementById('price-target');

    let activePrice = 0;
    let selectedLocationCoef = 1.0; // Дефолтное значение

    locationCards.forEach(card => {
        card.addEventListener('click', () => {
            locationCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            // Забираем коэффициент из data-атрибута карточки
            selectedLocationCoef = parseFloat(card.getAttribute('data-value'));
            runCalculator();
        });
    });

    function runCalculator() {
        const complPrice = parseFloat(document.querySelector('input[name="complexity"]:checked').value);
        const area = parseInt(areaSlider.value);

        areaNum.innerText = area;

        // Расчет и запуск счетчика цифр
        const calculatedTotal = Math.round(area * complPrice * selectedLocationCoef);
        animatePrice(calculatedTotal);
    }

    function animatePrice(endValue) {
        const duration = 500;
        const startValue = activePrice;
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = progress * (2 - progress);
            
            activePrice = Math.floor(ease * (endValue - startValue) + startValue);
            priceTarget.innerText = activePrice.toLocaleString('ru-RU');

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    }

    complexityInputs.forEach(i => i.addEventListener('change', runCalculator));
    areaSlider.addEventListener('input', runCalculator);

    // Первичный системный расчет цен при старте
    runCalculator();
});