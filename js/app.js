(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {
            console.warn();
        };
        new Swiper(".main-swiper", {
            loop: true,
            autoplay: {
                delay: 5e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            speed: 1500,
            spaceBetween: 10,
            breakpoints: {
                320: {
                    speed: 800
                },
                577: {
                    speed: 1500
                }
            }
        });
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {};
        console.warn = function() {};
        new Swiper(".company-income-swiper", {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 10,
            autoplay: {
                delay: 4e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination2",
                clickable: true
            },
            speed: 1e3,
            breakpoints: {
                320: {
                    speed: 800
                },
                577: {
                    speed: 1e3
                }
            }
        });
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {};
        console.warn = function() {};
        const companiesSwiper = new Swiper(".our-companies-slider__list", {
            slidesPerView: 3,
            spaceBetween: 20,
            autoplay: {
                delay: 4e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination3",
                clickable: true
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },
            speed: 1200,
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                    speed: 800
                },
                576: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                    speed: 1e3
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                    speed: 1200
                }
            }
        });
        const bullets3 = document.querySelector(".swiper-pagination3");
        bullets3.innerHTML = `\n    <span class="swiper-pagination-bullet"></span>\n    <span class="swiper-pagination-bullet"></span>\n    <span class="swiper-pagination-bullet"></span>\n  `;
        const allBullets3 = bullets3.querySelectorAll(".swiper-pagination-bullet");
        function updateBullet() {
            const activeIndex = companiesSwiper.realIndex % 3;
            allBullets3.forEach(((bullet, i) => {
                bullet.classList.toggle("swiper-pagination-bullet-active", i === activeIndex);
            }));
        }
        companiesSwiper.on("slideChange", updateBullet);
        allBullets3.forEach(((bullet, i) => {
            bullet.addEventListener("click", (() => {
                const totalSlides = companiesSwiper.slides.length - companiesSwiper.loopedSlides * 2;
                const slidesPerGroup = Math.ceil(totalSlides / 3);
                companiesSwiper.slideToLoop(i * slidesPerGroup, 800);
            }));
        }));
        updateBullet();
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {};
        console.warn = function() {};
        const trademarksSwiper = new Swiper(".my-trademarks-slider", {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            speed: 1200,
            pagination: {
                el: ".my-trademarks-pagination",
                clickable: true,
                renderBullet: function(index, className) {
                    return `<span class="${className}"></span>`;
                }
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                    speed: 800
                },
                576: {
                    slidesPerView: 1,
                    spaceBetween: 15,
                    speed: 1e3
                },
                992: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                    speed: 1200
                }
            }
        });
        const bullets = document.querySelector(".my-trademarks-pagination");
        bullets.innerHTML = `<span class="swiper-pagination-bullet"></span>\n                       <span class="swiper-pagination-bullet"></span>\n                       <span class="swiper-pagination-bullet"></span>`;
        trademarksSwiper.on("slideChange", (function() {
            const activeIndex = trademarksSwiper.realIndex % 3;
            const allBullets = bullets.querySelectorAll(".swiper-pagination-bullet");
            allBullets.forEach(((bullet, i) => {
                bullet.classList.toggle("swiper-pagination-bullet-active", i === activeIndex);
            }));
        }));
        const allBullets = bullets.querySelectorAll(".swiper-pagination-bullet");
        allBullets.forEach(((bullet, i) => {
            bullet.addEventListener("click", (() => {
                trademarksSwiper.slideToLoop(i, 800);
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const scrollButtons = document.querySelectorAll(".up");
        if (scrollButtons.length > 0) scrollButtons.forEach((button => {
            button.addEventListener("click", (() => {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const menuItems = document.querySelectorAll(".menu-item.has-submenu");
        menuItems.forEach((item => {
            item.addEventListener("click", (e => {
                e.stopPropagation();
                menuItems.forEach((i => {
                    if (i !== item) i.classList.remove("active");
                }));
                item.classList.toggle("active");
            }));
        }));
        document.addEventListener("click", (() => {
            menuItems.forEach((item => item.classList.remove("active")));
        }));
        document.addEventListener("click", (e => {
            if (!e.target.closest(".menu-item.has-submenu")) document.querySelectorAll(".menu-item.has-submenu").forEach((item => {
                item.classList.remove("active");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const burger = document.querySelector(".burger-menu");
        const menu = document.querySelector(".menu");
        burger.addEventListener("click", (e => {
            e.preventDefault();
            burger.classList.toggle("active");
            menu.classList.toggle("active");
            document.body.classList.toggle("no-scroll");
        }));
        links.forEach((link => {
            link.addEventListener("click", (() => {
                burger.classList.remove("active");
                menu.classList.remove("active");
                document.body.classList.remove("no-scroll");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        console.error = function() {};
        console.warn = function() {};
        const modal = document.getElementById("formModal");
        const openBtns = document.querySelectorAll(".form-btn");
        const closeBtn = modal.querySelector(".modal__close-btn");
        const overlay = modal.querySelector(".modal__overlay");
        openBtns.forEach((btn => {
            btn.addEventListener("click", (e => {
                e.preventDefault();
                modal.classList.add("active");
            }));
        }));
        closeBtn.addEventListener("click", (() => {
            modal.classList.remove("active");
        }));
        overlay.addEventListener("click", (() => {
            modal.classList.remove("active");
        }));
        document.addEventListener("keydown", (e => {
            if (e.key === "Escape") modal.classList.remove("active");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {
            console.warn();
        };
        new Swiper(".cta__blocks", {
            loop: true,
            direction: "vertical",
            autoplay: {
                delay: 5e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            speed: 1e3,
            mousewheel: true
        });
    }));
    window["FLS"] = true;
})();