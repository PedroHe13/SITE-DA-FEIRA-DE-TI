// ===== CURSOR CUSTOMIZADO =====
        const cursor = document.querySelector('.custom-cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Efeito nos botões e links
        const interactiveElements = document.querySelectorAll('a, button, .card, .option');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2)';
                cursor.style.background = 'rgba(0, 245, 255, 0.3)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'transparent';
            });
        });

        // ===== PARTÍCULAS ANIMADAS =====
        function createParticles() {
            const container = document.getElementById('particles');
            const particleCount = 50;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const startX = Math.random() * window.innerWidth;
                const startY = Math.random() * window.innerHeight;
                const tx = (Math.random() - 0.5) * 400;
                const ty = (Math.random() - 0.5) * 400;
                
                particle.style.left = startX + 'px';
                particle.style.top = startY + 'px';
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.animationDelay = Math.random() * 15 + 's';
                
                container.appendChild(particle);
            }
        }

        createParticles();

        // ===== SCROLL ANIMATIONS =====
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });

        // ===== HEADER SCROLL =====
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const header = document.getElementById('header');
            
            header.classList.toggle('scrolled', currentScroll > 100);
            
            lastScroll = currentScroll;
        });

        // ===== SMOOTH SCROLL =====
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // ===== MENU TOGGLE =====
        function toggleMenu() {
            document.getElementById('navLinks').classList.toggle('active');
            const spans = document.querySelectorAll('.menu-toggle span');
            spans.forEach((span, index) => {
                if (document.getElementById('navLinks').classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(10px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-10px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        }

        // ===== MODAIS =====
        function openModal(id) {
            const modal = document.getElementById(id);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(id) {
            const modal = document.getElementById(id);
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }

        window.onclick = function(e) {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('active');
                document.body.style.overflow = '';
            }
        }

        // ===== QUESTIONÁRIO =====
        function calcularResultado() {
            let front = 0, back = 0, full = 0;
            
            for(let i = 1; i <= 6; i++) {
                const selected = document.querySelector(`input[name="q${i}"]:checked`);
                if(selected) {
                    if(selected.value === 'front') front++;
                    if(selected.value === 'back') back++;
                    if(selected.value === 'full') full++;
                }
            }

            if(front === 0 && back === 0 && full === 0) {
                alert('Por favor, responda todas as perguntas!');
                return;
            }

            let titulo = "", desc = "", cursos = "";
            
            if(front >= back && front >= full) {
                titulo = "🎨 Você é FRONT-END!";
                desc = "Você ama criar experiências visuais incríveis e tem olho para design. Seu foco é transformar ideias em interfaces interativas e responsivas que encantam os usuários!";
                cursos = `
                    <h3 style='color:var(--primary);margin-bottom:1rem;font-size:1.8rem;'>
                        📚 Cursos recomendados para você:
                    </h3>
                    <ul style='text-align:left;margin:1rem 0;font-size:1.1rem;line-height:2;'>
                        <li>✓ Origamid - UI Design Avançado</li>
                        <li>✓ Rocketseat Discover - React & Next.js</li>
                        <li>✓ Alura - Formação Front-end</li>
                        <li>✓ Udemy - React Completo</li>
                    </ul>
                    <p style='margin-top:1.5rem;color:var(--accent);font-weight:bold;'>
                        💰 Salário médio: R$ 6.000 - R$ 15.000
                    </p>
                `;
            } else if(back >= full) {
                titulo = "⚙️ Você é BACK-END!";
                desc = "Você gosta de lógica, performance e arquitetura. O cérebro por trás das aplicações! Seu domínio é construir sistemas robustos, APIs eficientes e garantir que tudo funcione perfeitamente.";
                cursos = `
                    <h3 style='color:var(--primary);margin-bottom:1rem;font-size:1.8rem;'>
                        📚 Cursos recomendados para você:
                    </h3>
                    <ul style='text-align:left;margin:1rem 0;font-size:1.1rem;line-height:2;'>
                        <li>✓ Rocketseat - Node.js Completo</li>
                        <li>✓ Alura - Back-end com Java/Python</li>
                        <li>✓ Udemy - NestJS e Microserviços</li>
                        <li>✓ AWS - Cloud Practitioner</li>
                    </ul>
                    <p style='margin-top:1.5rem;color:var(--accent);font-weight:bold;'>
                        💰 Salário médio: R$ 7.000 - R$ 18.000
                    </p>
                `;
            } else {
                titulo = "🚀 Você é FULL-STACK!";
                desc = "Você quer dominar tudo! A pessoa mais valiosa e versátil do mercado. Capaz de construir aplicações completas do zero, desde o design até o deploy na nuvem!";
                cursos = `
                    <h3 style='color:var(--primary);margin-bottom:1rem;font-size:1.8rem;'>
                        📚 Cursos recomendados para você:
                    </h3>
                    <ul style='text-align:left;margin:1rem 0;font-size:1.1rem;line-height:2;'>
                        <li>✓ Digital House - Certified Tech Developer</li>
                        <li>✓ Rocketseat Ignite - Full Stack</li>
                        <li>✓ Le Wagon - Web Development Bootcamp</li>
                        <li>✓ Alura - Formação Completa</li>
                    </ul>
                    <p style='margin-top:1.5rem;color:var(--accent);font-weight:bold;'>
                        💰 Salário médio: R$ 8.000 - R$ 20.000+
                    </p>
                `;
            }

            document.getElementById('resultTitle').innerHTML = titulo;
            document.getElementById('resultDescription').innerHTML = desc;
            document.getElementById('recommendedCourses').innerHTML = cursos;
            
            const resultDiv = document.getElementById('quizResult');
            resultDiv.style.display = 'block';
            
            setTimeout(() => {
                resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }

        // ===== PARALLAX EFFECT =====
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.circle');
            
            parallaxElements.forEach((el, index) => {
                const speed = (index + 1) * 0.3;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });

        // ===== ANIMAÇÃO NOS CARDS =====
        document.querySelectorAll('.card, .course-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });

        // ===== TIPO TYPEWRITER EFFECT =====
        function typeWriter(element, text, speed = 50) {
            let i = 0;
            element.innerHTML = '';
            
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            
            type();
        }

        // ===== LOADING ANIMATION =====
        window.addEventListener('load', () => {
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 1s ease';
                document.body.style.opacity = '1';
            }, 100);
        });

        // ===== EASTER EGG - KONAMI CODE =====
        let konamiCode = [];
        const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        
        document.addEventListener('keydown', (e) => {
            konamiCode.push(e.key);
            konamiCode = konamiCode.slice(-10);
            
            if (konamiCode.join('') === konamiSequence.join('')) {
                document.body.style.animation = 'rainbow 2s linear infinite';
                setTimeout(() => {
                    document.body.style.animation = '';
                    alert('🎉 Parabéns! Você descobriu o easter egg! Você é um verdadeiro tech enthusiast!');
                }, 2000);
            }
        });

        // ===== PERFORMANCE OPTIMIZATION =====
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[data-src]');
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        }

        // ===== MATRIX RAIN EFFECT =====
        function createMatrixRain() {
            const canvas = document.createElement('canvas');
            canvas.id = 'matrixCanvas';
            canvas.style.position = 'fixed';
            canvas.style.top = '0';
            canvas.style.left = '0';
            canvas.style.width = '100%';
            canvas.style.height = '100%';
            canvas.style.zIndex = '-1';
            canvas.style.opacity = '0.15';
            canvas.style.pointerEvents = 'none';
            document.body.appendChild(canvas);

            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const matrix = "01";
            const fontSize = 14;
            const columns = canvas.width / fontSize;
            const drops = Array(Math.floor(columns)).fill(1);

            function drawMatrix() {
                ctx.fillStyle = 'rgba(5, 7, 20, 0.05)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                
                ctx.fillStyle = '#00f5ff';
                ctx.font = fontSize + 'px monospace';

                for (let i = 0; i < drops.length; i++) {
                    const text = matrix[Math.floor(Math.random() * matrix.length)];
                    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                    
                    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                        drops[i] = 0;
                    }
                    drops[i]++;
                }
            }

            setInterval(drawMatrix, 50);

            window.addEventListener('resize', () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            });
        }

        // Ativar Matrix Rain apenas no hero
        let matrixActive = false;
        window.addEventListener('scroll', () => {
            if (window.pageYOffset < window.innerHeight && !matrixActive) {
                createMatrixRain();
                matrixActive = true;
            }
        });

        // ===== FLOATING ACTION BUTTON =====
        const fab = document.createElement('div');
        fab.innerHTML = '⬆';
        fab.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            cursor: pointer;
            opacity: 0;
            transform: scale(0);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 999;
            box-shadow: 0 10px 30px rgba(0, 245, 255, 0.5);
        `;
        document.body.appendChild(fab);

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                fab.style.opacity = '1';
                fab.style.transform = 'scale(1)';
            } else {
                fab.style.opacity = '0';
                fab.style.transform = 'scale(0)';
            }
        });

        fab.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        fab.addEventListener('mouseenter', () => {
            fab.style.transform = 'scale(1.2) rotate(180deg)';
            fab.style.boxShadow = '0 15px 50px rgba(0, 245, 255, 0.8)';
        });

        fab.addEventListener('mouseleave', () => {
            fab.style.transform = 'scale(1) rotate(0deg)';
            fab.style.boxShadow = '0 10px 30px rgba(0, 245, 255, 0.5)';
        });

        // ===== TEXTO COM EFEITO GLITCH =====
        function glitchEffect(element) {
            const text = element.textContent;
            const glitchChars = '!<>-_\\/[]{}—=+*^?#________';
            let iteration = 0;
            
            const interval = setInterval(() => {
                element.textContent = text
                    .split('')
                    .map((char, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                    })
                    .join('');
                
                if (iteration >= text.length) {
                    clearInterval(interval);
                }
                
                iteration += 1 / 3;
            }, 30);
        }

        // Aplicar glitch nos títulos ao aparecer
        const glitchObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    glitchEffect(entry.target);
                    glitchObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.section-title').forEach(title => {
            glitchObserver.observe(title);
        });

        // ===== ONDAS DE CLICK =====
        document.addEventListener('click', (e) => {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(0, 245, 255, 0.6), transparent);
                pointer-events: none;
                animation: rippleEffect 0.6s ease-out;
                left: ${e.clientX - 10}px;
                top: ${e.clientY - 10}px;
                z-index: 9999;
            `;
            document.body.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });

        // ===== TILT EFFECT NOS MODAIS =====
        document.querySelectorAll('.modal-content').forEach(modal => {
            modal.addEventListener('mousemove', (e) => {
                const rect = modal.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 50;
                const rotateY = (centerX - x) / 50;
                
                modal.style.transform = `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            modal.addEventListener('mouseleave', () => {
                modal.style.transform = 'perspective(2000px) rotateX(0) rotateY(0)';
            });
        });

        // ===== PROGRESS BAR DE SCROLL =====
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--primary), var(--secondary), var(--accent));
            z-index: 10001;
            transition: width 0.1s ease;
            box-shadow: 0 0 20px var(--primary);
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });

        // ===== SHAKE ANIMATION NOS BOTÕES =====
        document.querySelectorAll('.cta-button, .enroll-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                this.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
            });
        });

        // ===== CONFETTI EFFECT NO RESULTADO DO QUIZ =====
        function createConfetti() {
            const colors = ['#00f5ff', '#ff00ff', '#00ff88'];
            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    left: ${Math.random() * 100}%;
                    top: -10px;
                    opacity: 1;
                    transform: rotate(${Math.random() * 360}deg);
                    animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 5000);
            }
        }

        // Modificar a função calcularResultado para adicionar confetti
        const originalCalc = calcularResultado;
        calcularResultado = function() {
            originalCalc();
            createConfetti();
        };

        // ===== TYPING INDICATOR =====
        function addTypingEffect() {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'typing-indicator';
            typingDiv.innerHTML = '<span></span><span></span><span></span>';
            typingDiv.style.cssText = `
                display: inline-flex;
                gap: 5px;
                padding: 10px;
            `;
            return typingDiv;
        }

        // ===== NOTIFICATION SYSTEM =====
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: -400px;
                background: ${type === 'success' ? 'linear-gradient(135deg, #00ff88, #00f5ff)' : 'linear-gradient(135deg, #ff00ff, #00f5ff)'};
                color: var(--dark);
                padding: 1.5rem 2rem;
                border-radius: 15px;
                font-weight: bold;
                z-index: 10000;
                transition: right 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                box-shadow: 0 10px 40px rgba(0, 245, 255, 0.5);
                max-width: 350px;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.right = '30px';
            }, 100);
            
            setTimeout(() => {
                notification.style.right = '-400px';
                setTimeout(() => notification.remove(), 500);
            }, 3000);
        }

        // Mostrar notificação de boas-vindas
        setTimeout(() => {
            showNotification('🚀 Bem-vindo à Feira de TI - Castelao! Explore as oportunidades em TI.', 'success');
        }, 1500);

        // ===== EASTER EGG: Double Click Logo =====
        document.querySelector('.logo').addEventListener('dblclick', () => {
            document.body.style.animation = 'rainbow 3s linear infinite';
            showNotification('🎨 Modo Arco-Íris Ativado!', 'success');
            setTimeout(() => {
                document.body.style.animation = '';
            }, 3000);
        });
