/** 
 * ===================================================================
 * main js
 *
 * ------------------------------------------------------------------- 
 */ 

(function() {

	"use strict";

	/*---------------------------------------------------- */
	/* Preloader
	------------------------------------------------------ */ 
   window.addEventListener('load', function() {
      const loader = document.querySelector("#loader");
      const preloader = document.querySelector("#preloader");

      if (loader) {
         loader.style.transition = 'opacity 0.5s';
         loader.style.opacity = '0';
      }
      
      if (preloader) {
         setTimeout(() => {
            preloader.style.transition = 'opacity 0.5s';
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 500);
         }, 300);
      }
  	});

	/*----------------------------------------------------- */
	/* Alert Boxes
  	------------------------------------------------------- */
	document.querySelectorAll('.alert-box .close').forEach(button => {
		button.addEventListener('click', function(e) {
			e.preventDefault();
			this.parentElement.style.opacity = '0';
			setTimeout(() => this.parentElement.style.display = 'none', 500);
		});
	});	

	/*----------------------------------------------------- */
	/* Stat Counter
  	------------------------------------------------------- */
	const statSection = document.querySelector("#stats");

	if (statSection) {
		const stats = document.querySelectorAll(".stat-count");
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					stats.forEach(stat => {
						const target = parseInt(stat.textContent, 10);
						let current = 0;

						const counter = setInterval(() => {
							if (current >= target) {
								clearInterval(counter);
								stat.textContent = target;
							} else {
								current += Math.ceil(target / 100);
								stat.textContent = current > target ? target : current;
							}
						}, 40);
					});
					observer.unobserve(statSection);
				}
			});
		}, { threshold: 0.1 });

		observer.observe(statSection);
	}


	/*-----------------------------------------------------*/
  	/* Navigation Menu
   ------------------------------------------------------ */  
   const toggleButton = document.querySelector('.menu-toggle');
   const nav = document.querySelector('.main-navigation');

   if (toggleButton && nav) {
       toggleButton.addEventListener('click', (e) => {
           e.preventDefault();
           toggleButton.classList.toggle('is-clicked');
           nav.classList.toggle('is-open');
       });

       nav.querySelectorAll('li a').forEach((link) => {
           link.addEventListener('click', () => {
               toggleButton.classList.remove('is-clicked');
               nav.classList.remove('is-open');
           });
       });
   }


   /*---------------------------------------------------- */
  	/* Highlight the current section in the navigation bar
  	------------------------------------------------------ */
	const sections = document.querySelectorAll("section");
	const navigationLinks = document.querySelectorAll("#main-nav-wrap li a");

	if (sections.length && navigationLinks.length) {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					navigationLinks.forEach(link => {
						link.parentElement.classList.remove("current");
						if (link.getAttribute("href").substring(1) === entry.target.id) {
							link.parentElement.classList.add("current");
						}
					});
				}
			});
		}, { threshold: 0.25 });

		sections.forEach(section => {
			observer.observe(section);
		});
	}


	/*---------------------------------------------------- */
  	/* Smooth Scrolling
  	------------------------------------------------------ */
  	document.querySelectorAll('.smoothscroll').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault();
	
			const targetId = this.getAttribute('href');
			const targetElement = document.querySelector(targetId);
	
			if (targetElement) {
				targetElement.scrollIntoView({
					behavior: 'smooth'
				});
			}
		});
	});


  	/*---------------------------------------------------- */
	/*	contact form - NOTE: This requires server-side logic (sendEmail.php)
	------------------------------------------------------ */

	/* local validation */
	const contactForm = document.querySelector('#contactForm');
	if (contactForm) {
		contactForm.addEventListener('submit', function(e) {
			e.preventDefault();

			const sLoader = document.querySelector('#submit-loader');
			const messageWarning = document.querySelector('#message-warning');
			const messageSuccess = document.querySelector('#message-success');

			sLoader.style.display = 'block';

			const formData = new FormData(this);

			fetch('inc/sendEmail.php', {
				method: 'POST',
				body: formData
			})
			.then(response => response.text())
			.then(text => {
				sLoader.style.display = 'none';
				if (text == 'OK') {
					if (messageWarning) messageWarning.style.display = 'none';
					contactForm.style.display = 'none';
					if (messageSuccess) messageSuccess.style.display = 'block';
				} else {
					if (messageWarning) {
						messageWarning.textContent = text;
						messageWarning.style.display = 'block';
					}
				}
			})
			.catch(() => {
				sLoader.style.display = 'none';
				if (messageWarning) {
					messageWarning.textContent = "Something went wrong. Please try again.";
					messageWarning.style.display = 'block';
				}
			});
		});
	}

 	/*----------------------------------------------------- */
  	/* Back to top
   ------------------------------------------------------- */ 
	const goTopBtn = document.querySelector('#go-top');

	if (goTopBtn) {
		const pxShow = 300;

		window.addEventListener('scroll', () => {
			if (window.scrollY >= pxShow) {
				goTopBtn.classList.add('show');
			} else {
				goTopBtn.classList.remove('show');
			}
		});
	}

})();