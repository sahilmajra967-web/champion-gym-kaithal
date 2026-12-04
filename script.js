/* ============================================================
   Champion Gym, Kaithal — Scripts
   ============================================================ */
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '919729308205';

    /* ---------- Header scroll state + progress bar ---------- */
    var header = document.getElementById('header');
    var progress = document.getElementById('scrollProgress');

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        if (header) header.classList.toggle('scrolled', y > 40);
        if (progress) {
            var doc = document.documentElement;
            var max = doc.scrollHeight - doc.clientHeight;
            progress.style.width = max > 0 ? (y / max) * 100 + '%' : '0%';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu ---------- */
    var hamburger = document.getElementById('hamburger');
    var navLinks = document.getElementById('navLinks');

    function closeMenu() {
        if (!navLinks || !hamburger) return;
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            var open = navLinks.classList.toggle('open');
            hamburger.classList.toggle('open', open);
            hamburger.setAttribute('aria-expanded', String(open));
            hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            document.body.style.overflow = open ? 'hidden' : '';
        });

        navLinks.addEventListener('click', function (e) {
            if (e.target.closest('a')) closeMenu();
        });

        window.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeMenu();
        });
    }

    /* ---------- Scroll spy ---------- */
    var sections = document.querySelectorAll('main section[id]');
    var links = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window && sections.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.id;
                    links.forEach(function (l) {
                        l.classList.toggle('active', l.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var revealObs = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) { revealObs.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ---------- Pricing "Join Now" buttons ---------- */
    var planSelect = document.getElementById('plan');
    document.querySelectorAll('.plan-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var plan = btn.getAttribute('data-plan');
            if (planSelect) {
                for (var i = 0; i < planSelect.options.length; i++) {
                    if (planSelect.options[i].value === plan) {
                        planSelect.selectedIndex = i;
                        break;
                    }
                }
            }
            var join = document.getElementById('join');
            if (join) join.scrollIntoView({ behavior: 'smooth', block: 'start' });
            var nameInput = document.getElementById('name');
            if (nameInput) setTimeout(function () { nameInput.focus({ preventScroll: true }); }, 650);
        });
    });

    /* ---------- Enquiry form -> WhatsApp ---------- */
    var form = document.getElementById('enquiryForm');
    var note = document.getElementById('formNote');
    var phoneInput = document.getElementById('phone');

    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
            phoneInput.classList.remove('invalid');
        });
    }

    function setNote(msg, type) {
        if (!note) return;
        note.textContent = msg;
        note.className = 'form-note' + (type ? ' ' + type : '');
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = (form.name.value || '').trim();
            var phone = (form.phone.value || '').trim();
            var plan = form.plan.value;

            if (name.length < 2) {
                setNote('Please enter your name.', 'error');
                form.name.focus();
                return;
            }
            if (!/^[6-9]\d{9}$/.test(phone)) {
                setNote('Please enter a valid 10-digit mobile number.', 'error');
                if (phoneInput) phoneInput.classList.add('invalid');
                form.phone.focus();
                return;
            }
            if (!plan) {
                setNote('Please select a membership plan.', 'error');
                form.plan.focus();
                return;
            }

            var message =
                'Hi Champion Gym!%0A' +
                'Name: ' + encodeURIComponent(name) + '%0A' +
                'Phone: ' + encodeURIComponent(phone) + '%0A' +
                'Plan: ' + encodeURIComponent(plan) + '%0A%0A' +
                'I would like to enquire about joining.';

            setNote('Opening WhatsApp with your enquiry…', 'success');
            window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message, '_blank', 'noopener');
        });
    }

    /* ---------- Gallery lightbox ---------- */
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var galleryImgs = Array.prototype.slice.call(document.querySelectorAll('.gallery-item img'));
    var currentIndex = 0;

    function showImage(index) {
        if (!lightboxImg || !galleryImgs.length) return;
        currentIndex = (index + galleryImgs.length) % galleryImgs.length;
        var src = galleryImgs[currentIndex].getAttribute('src');
        lightboxImg.setAttribute('src', src);
        lightboxImg.setAttribute('alt', galleryImgs[currentIndex].getAttribute('alt') || '');
    }

    function openLightbox(index) {
        if (!lightbox) return;
        showImage(index);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.hidden = true;
        document.body.style.overflow = '';
    }

    galleryImgs.forEach(function (img, i) {
        var btn = img.closest('.gallery-item');
        if (btn) btn.addEventListener('click', function () { openLightbox(i); });
    });

    var lbClose = document.getElementById('lightboxClose');
    var lbPrev = document.getElementById('lightboxPrev');
    var lbNext = document.getElementById('lightboxNext');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { showImage(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { showImage(currentIndex + 1); });

    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    window.addEventListener('keydown', function (e) {
        if (!lightbox || lightbox.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        else if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ---------- Membership signup + Razorpay ---------- */
    var RAZORPAY_KEY = 'rzp_test_1234567890'; // Replace with your live Razorpay key in production
    var signupForm = document.getElementById('signupForm');
    var signupPlan = document.getElementById('signupPlan');
    var signupAmountLabel = document.getElementById('signupPlanAmount');
    var signupAmountValue = document.getElementById('signupPlanAmountValue');
    var signupPayBtn = document.getElementById('signupPayBtn');
    var signupNote = document.getElementById('signupNote');
    var paymentModal = document.getElementById('paymentModal');
    var modalBackdrop = document.getElementById('modalBackdrop');
    var modalClose = document.getElementById('modalClose');
    var modalDoneBtn = document.getElementById('modalDoneBtn');
    var modalIcon = document.getElementById('modalIcon');
    var modalTitle = document.getElementById('modalTitle');
    var modalMessage = document.getElementById('modalMessage');

    function setSignupNote(msg, type) {
        if (!signupNote) return;
        signupNote.textContent = msg;
        signupNote.className = 'form-note' + (type ? ' ' + type : '');
    }

    function updateSignupAmount() {
        if (!signupPlan || !signupAmountValue || !signupAmountLabel) return;
        var selected = signupPlan.options[signupPlan.selectedIndex];
        var amount = selected.getAttribute('data-amount');
        if (amount) {
            var rupees = (parseInt(amount, 10) / 100).toLocaleString('en-IN');
            signupAmountValue.textContent = '₹' + rupees;
            signupAmountLabel.style.display = 'inline-block';
            signupAmountLabel.style.marginRight = '8px';
            signupAmountLabel.style.fontWeight = '600';
        } else {
            signupAmountLabel.style.display = 'none';
        }
    }

    if (signupPlan) {
        signupPlan.addEventListener('change', updateSignupAmount);
        updateSignupAmount();
    }

    function openModal() {
        if (!paymentModal || !modalBackdrop) return;
        paymentModal.hidden = false;
        modalBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!paymentModal || !modalBackdrop) return;
        paymentModal.hidden = true;
        modalBackdrop.hidden = true;
        document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    if (signupForm) {
        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = (signupForm.name.value || '').trim();
            var phone = (signupForm.phone.value || '').trim();
            var email = (signupForm.email.value || '').trim();
            var plan = signupPlan.value;

            if (name.length < 2) {
                setSignupNote('Please enter your name.', 'error');
                signupForm.name.focus();
                return;
            }
            if (!/^[6-9]\d{9}$/.test(phone)) {
                setSignupNote('Please enter a valid 10-digit mobile number.', 'error');
                signupForm.phone.focus();
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setSignupNote('Please enter a valid email address.', 'error');
                signupForm.email.focus();
                return;
            }
            if (!plan) {
                setSignupNote('Please select a membership plan.', 'error');
                signupForm.plan.focus();
                return;
            }

            var selected = signupPlan.options[signupPlan.selectedIndex];
            var amount = parseInt(selected.getAttribute('data-amount'), 10);
            var planName = selected.textContent.split('—')[0].trim();

            setSignupNote('Opening payment gateway…', 'success');
            signupPayBtn.disabled = true;
            signupPayBtn.textContent = 'Opening Razorpay…';

            var options = {
                key: RAZORPAY_KEY,
                amount: amount,
                currency: 'INR',
                name: 'Champion Gym, Kaithal',
                description: 'Membership Signup — ' + planName,
                image: 'images/gym-1.jpg',
                order_id: null,
                handler: function (response) {
                    signupPayBtn.disabled = false;
                    signupPayBtn.textContent = 'Pay & Join Now';
                    setSignupNote('Payment verified. Redirecting…', 'success');
                    modalIcon.textContent = '&#10003;';
                    modalIcon.style.color = '#3ddc84';
                    modalTitle.textContent = 'Payment Successful!';
                    modalMessage.textContent = 'Thank you, ' + name + '! Your ' + planName + ' membership is now active. Visit Champion Gym to start training.';
                    openModal();
                },
                prefill: {
                    name: name,
                    contact: phone,
                    email: email
                },
                theme: {
                    color: '#e10600'
                },
                modal: {
                    ondismiss: function () {
                        signupPayBtn.disabled = false;
                        signupPayBtn.textContent = 'Pay & Join Now';
                        setSignupNote('Payment cancelled. You can try again.', 'error');
                    }
                }
            };

            var rzp = new Razorpay(options);
            rzp.open();
        });
    }
    /* ---------- Stat counters ---------- */
    var statEls = document.querySelectorAll('.stat-num[data-target]');
    if (statEls.length && 'IntersectionObserver' in window) {
        var counted = false;
        var counterObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting || counted) return;
                counted = true;
                statEls.forEach(function (el) {
                    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
                    var duration = 1500;
                    var start = performance.now();
                    function tick(now) {
                        var progress = Math.min((now - start) / duration, 1);
                        el.textContent = Math.floor(progress * target);
                        if (progress < 1) requestAnimationFrame(tick);
                        else el.textContent = target;
                    }
                    requestAnimationFrame(tick);
                });
            });
        }, { threshold: 0.4 });
        counterObs.observe(statEls[0].closest('.about-stats') || statEls[0]);
    } else {
        statEls.forEach(function (el) { el.textContent = el.getAttribute('data-target'); });
    }
})();
