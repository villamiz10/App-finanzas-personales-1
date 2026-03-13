document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (header && window.scrollY > 50) {
            header.classList.add('scrolled');
        } else if (header) {
            header.classList.remove('scrolled');
        }
    });

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Animations
    gsap.from('.reveal-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.to('.shape-1', {
        x: 50,
        y: 50,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.shape-2', {
        x: -40,
        y: 10,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
    });

    // Scroll Reveal for all sections
    const reveals = document.querySelectorAll('.scroll-reveal');
    reveals.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        });
    });

    // Insurance Wheel Logic
    const wheelItems = document.querySelectorAll('.wheel-item');
    const infoDisplay = document.getElementById('insurance-detail');
    const defaultInfo = "Pasa el cursor sobre una categoría para ver su importancia.";

    if (wheelItems.length > 0 && infoDisplay) {
        wheelItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const info = item.getAttribute('data-info');
                infoDisplay.textContent = info;
                infoDisplay.style.color = 'var(--secondary)';
            });

            item.addEventListener('mouseleave', () => {
                infoDisplay.textContent = defaultInfo;
                infoDisplay.style.color = '#555';
            });
        });
    }

    // Form Submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = '¡Enviado!';
            btn.style.backgroundColor = '#4CAF50';
            form.reset();
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
            }, 3000);
        });
    });

    // --- DIAGNÓSTICO FINANCIERO 360 ---
    const diagnosisData = {
        categories: [
            {
                name: "Ahorro",
                icon: "💰",
                questions: [
                    "¿Ahorras al menos el 10% de tus ingresos regularmente?",
                    "¿Tienes un fondo de emergencia para 3-6 meses de gastos?",
                    "¿Tus ahorros tienen metas claras y plazos definidos?"
                ],
                feedback: {
                    green: "¡Excelente! Tienes el hábito del ahorro muy bien integrado.",
                    yellow: "Vas por buen camino, pero puedes fortalecer tu fondo de reserva.",
                    red: "El ahorro es tu primera prioridad a mejorar. Empieza con poco."
                }
            },
            {
                name: "Gasto",
                icon: "💸",
                questions: [
                    "¿Llevas un registro detallado de tus ingresos y gastos?",
                    "¿Planificas tus compras importantes con anticipación?",
                    "¿Vives habitualmente por debajo de tus ingresos totales?"
                ],
                feedback: {
                    green: "Dominas tu flujo de caja. Sabes exactamente a dónde va tu dinero.",
                    yellow: "Tienes control, pero algunos gastos hormiga se te están escapando.",
                    red: "Necesitas un presupuesto urgente para evitar que el dinero se esfume."
                }
            },
            {
                name: "Deuda",
                icon: "💳",
                questions: [
                    "¿Pagas el total de tus tarjetas de crédito cada mes?",
                    "¿Tus deudas de consumo son menores al 30% de tu ingreso?",
                    "¿Evitas usar deuda para gastos que no generan valor?"
                ],
                feedback: {
                    green: "Usas la deuda con inteligencia o te mantienes libre de ella.",
                    yellow: "Cuidado con el endeudamiento, estás cerca del límite saludable.",
                    red: "La deuda te está quitando libertad. Plan de choque necesario."
                }
            },
            {
                name: "Inversión",
                icon: "📈",
                questions: [
                    "¿Conoces tu perfil de riesgo y objetivos de inversión?",
                    "¿Tienes inversiones diversificadas en diferentes activos?",
                    "¿Inviertes de forma sistemática para tu futuro/jubilación?"
                ],
                feedback: {
                    green: "Eres un estratega. Estás haciendo que el dinero trabaje para ti.",
                    yellow: "Ya inviertes, pero te falta diversificación o una estrategia clara.",
                    red: "Tu dinero está perdiendo valor. Es hora de aprender a invertir."
                }
            },
            {
                name: "Protección",
                icon: "🛡️",
                questions: [
                    "¿Cuentas con seguros que cubran salud y vida adecuadamente?",
                    "¿Proteges tu patrimonio (casa, auto) ante riesgos mayores?",
                    "¿Conoces las coberturas reales de tus pólizas actuales?"
                ],
                feedback: {
                    green: "Estás blindado ante imprevistos. Has protegido lo que importa.",
                    yellow: "Tienes coberturas básicas, pero hay huecos peligrosos en tu blindaje.",
                    red: "Estás muy expuesto. Un imprevisto podría arruinar tus finanzas."
                }
            }
        ],
        profiles: [
            { name: "Constructor Novato", range: [15, 35], desc: "Estás dando tus primeros pasos. Es el momento ideal para sentar bases sólidas." },
            { name: "Hacedor en Formación", range: [36, 55], desc: "Ya tienes buenos hábitos, pero aún hay áreas clave que optimizar para tu libertad." },
            { name: "Maestro Financiero", range: [56, 75], desc: "¡Felicidades! Tienes un control excepcional. Eres un ejemplo de hacedor financiero." }
        ]
    };

    let currentStep = 0;
    const allQuestions = [];
    diagnosisData.categories.forEach(cat => {
        cat.questions.forEach(q => {
            allQuestions.push({ category: cat.name, text: q, icon: cat.icon });
        });
    });

    const userAnswers = new Array(allQuestions.length).fill(0);

    const modal = document.getElementById('diagnosis-modal');
    const questionBox = document.getElementById('question-container');
    const progressBar = document.getElementById('diagnosis-progress-bar');
    const stepIndicator = document.getElementById('step-indicator');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const stepperView = document.getElementById('diagnosis-stepper');
    const resultsView = document.getElementById('diagnosis-results');

    window.openDiagnosis = () => {
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            currentStep = 0;
            userAnswers.fill(0);
            if (stepperView) stepperView.style.display = 'block';
            if (resultsView) resultsView.style.display = 'none';
            renderQuestion();
        }
    };

    window.closeDiagnosis = () => {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    const renderQuestion = () => {
        const q = allQuestions[currentStep];
        if (!q || !questionBox) return;

        const progress = ((currentStep + 1) / allQuestions.length) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (stepIndicator) stepIndicator.textContent = `Paso ${currentStep + 1} de ${allQuestions.length}`;

        questionBox.innerHTML = `
            <div class="category-tag">${q.icon} ${q.category}</div>
            <h3 class="question-text">${q.text}</h3>
            <div class="rating-selector">
                ${[1, 2, 3, 4, 5].map(num => `
                    <button class="rating-btn ${userAnswers[currentStep] === num ? 'active' : ''}" 
                            onclick="selectRating(${num})">${num}</button>
                `).join('')}
            </div>
        `;

        if (prevBtn) prevBtn.style.display = currentStep > 0 ? 'inline-block' : 'none';
        if (nextBtn) {
            nextBtn.textContent = currentStep === allQuestions.length - 1 ? 'Finalizar' : 'Siguiente';
            nextBtn.disabled = userAnswers[currentStep] === 0;
        }
    };

    window.selectRating = (val) => {
        userAnswers[currentStep] = val;
        renderQuestion();
    };

    window.nextStep = () => {
        if (currentStep < allQuestions.length - 1) {
            currentStep++;
            renderQuestion();
        } else {
            showResults();
        }
    };

    window.prevStep = () => {
        if (currentStep > 0) {
            currentStep--;
            renderQuestion();
        }
    };

    const showResults = () => {
        if (stepperView) stepperView.style.display = 'none';
        if (resultsView) resultsView.style.display = 'block';

        const totalScore = userAnswers.reduce((a, b) => a + b, 0);
        const profile = diagnosisData.profiles.find(p => totalScore >= p.range[0] && totalScore <= p.range[1]);

        const profileTitle = document.getElementById('result-profile-title');
        const profileDesc = document.getElementById('result-profile-desc');
        if (profileTitle) profileTitle.textContent = `¡Eres un ${profile.name}!`;
        if (profileDesc) profileDesc.textContent = profile.desc;

        // Reset and fill results grid
        diagnosisData.categories.forEach((cat, idx) => {
            const catScore = userAnswers.slice(idx * 3, idx * 3 + 3).reduce((a, b) => a + b, 0);
            const card = document.querySelector(`.result-category-card[data-cat="${cat.name}"]`);
            if (!card) return;

            const light = card.querySelector('.cat-traffic-light');
            const feedbackText = card.querySelector('.cat-feedback');

            if (light) {
                light.className = 'cat-traffic-light';
                let color = '';
                if (catScore < 8) {
                    color = 'red';
                    if (feedbackText) feedbackText.textContent = cat.feedback.red;
                } else if (catScore < 12) {
                    color = 'yellow';
                    if (feedbackText) feedbackText.textContent = cat.feedback.yellow;
                } else {
                    color = 'green';
                    if (feedbackText) feedbackText.textContent = cat.feedback.green;
                }
                light.classList.add(color);
            }
        });
    };
});
