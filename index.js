gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // 1. Back to Top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) backToTop.classList.add('visible');
            else backToTop.classList.remove('visible');
        });
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // 2. Cursor Blob
    const blob = document.getElementById("cursor-blob");
    if (blob) {
        window.addEventListener("mousemove", (e) => {
            gsap.to(blob, { x: e.clientX - 300, y: e.clientY - 300, duration: 0.5, ease: "power2.out" });
        });
    }

    // 3. Sticky Card Animation
    document.querySelectorAll(".index-card").forEach((card, index) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 100px",
                pin: true,
                pinSpacing: false,
                scrub: true,
                end: "+=100%"
            },
            scale: 0.95 - (index * 0.02),
            filter: "blur(20px)",
            opacity: 0.1
        });
    });

    // 4. Reveal Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".index-service-row, .index-process-step").forEach(el => {
        el.style.opacity = 0;
        el.style.transform = "translateY(30px)";
        el.style.transition = "0.8s ease-out";
        observer.observe(el);
    });

    // 5. Hover Image Effect
    const img = document.getElementById('hover-img');
    const items = document.querySelectorAll('.index-process-item');
    if (img && items.length > 0) {
        items.forEach(item => {
            item.addEventListener('mouseenter', (e) => {
                img.src = item.getAttribute('data-img');
                img.style.display = 'block';
            });
            item.addEventListener('mousemove', (e) => {
                img.style.left = (e.clientX + 20) + 'px';
                img.style.top = (e.clientY + 20) + 'px';
            });
            item.addEventListener('mouseleave', () => img.style.display = 'none');
        });
    }

    // 6. Slider Buttons
    const btn = document.querySelector(".index-slider-btn");
    const phoneCards = document.querySelectorAll(".index-phone-card");
    if (btn && phoneCards.length > 0) {
        btn.addEventListener("click", () => {
            const first = phoneCards[0];
            first.style.transform = "translateX(-200px)";
            first.style.opacity = "0";
            setTimeout(() => {
                first.remove();
                document.querySelector(".index-case-cards").appendChild(first);
                first.style.transform = "";
                first.style.opacity = "";
            }, 400);
        });
    }

    // 7. Campaign Track
    const track = document.getElementById("campaignCards");
    const next = document.getElementById("campaignNext");
    let idx = 0;
    if (next && track) {
        next.addEventListener("click", () => {
            idx++;
            if (idx >= track.children.length) idx = 0;
            track.style.transform = `translateX(-${idx * 280}px)`;
        });
    }

    // 8. Swiper
    if (document.querySelector(".index-campaignSwiper")) {
        new Swiper(".index-campaignSwiper", {
            slidesPerView: 1,
            spaceBetween: 50,
            pagination: { el: ".swiper-pagination", clickable: true },
        });
    }

    // -------------------------- About page scroll animations --------------------------
    const fades = document.querySelectorAll('.fade')
    window.addEventListener('scroll', () => {
        fades.forEach(el => {
            const top = el.getBoundingClientRect().top
            const trigger = window.innerHeight - 100
            if (top < trigger) {
                el.classList.add('show')
            }
        })
    });

    // COUNTER
    const counters = document.querySelectorAll(".counter")
    counters.forEach(counter => {
        counter.innerText = "0"
        const update = () => {
            const target = +counter.getAttribute("data-target")
            const c = +counter.innerText
            const inc = target / 100
            if (c < target) {
                counter.innerText = Math.ceil(c + inc)
                setTimeout(update, 20)
            } else {
                counter.innerText = target
            }
        }
        update()
    });

});

/* MOBILE MENU */
function toggleMenu(){
    document.getElementById("nav").classList.toggle("active");
}

/* SCROLL EFFECT */
window.addEventListener("scroll", function(){
    const header = document.getElementById("header");
    if(window.scrollY > 50){
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});