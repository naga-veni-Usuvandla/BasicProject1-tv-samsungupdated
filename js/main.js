var checkTime;

//Initialize function
var init = function () {
    // TODO:: Do your initialization job
    console.log('init() called');
    
    document.addEventListener('visibilitychange', function() {
        if(document.hidden){
            // Something you want to do when hide or exit.
        } else {
            // Something you want to do when resume.
        }
    });
 
    // add eventListener for keydown
    document.addEventListener('keydown', function(e) {
    	switch(e.keyCode){
    	case 37: //LEFT arrow
    		break;
    	case 38: //UP arrow
    		break;
    	case 39: //RIGHT arrow
    		break;
    	case 40: //DOWN arrow
    		break;
    	case 13: //OK button
    		break;
    	case 10009: //RETURN button
		tizen.application.getCurrentApplication().exit();
    		break;
    	default:
    		console.log('Key code : ' + e.keyCode);
    		break;
    	}
    });
};
// window.onload can work without <body onload="">
window.onload = init;

function startTime() {
    var today = new Date();
    var h = today.getHours();
    var m = today.getMinutes();
    var s = today.getSeconds();
    m = checkTime(m);
    s = checkTime(s);
    document.getElementById('divbutton1').innerHTML='Current time: ' + h + ':' + m + ':' + s;
    setTimeout(startTime, 10);
}

function checkTime(i) {
    if (i < 10) {
        i='0' + i;
    }
    return i;
}



// focusable cards
document.addEventListener("keydown", function (e) {
	  const k = e.key;
	  const kc = e.keyCode;
	  const focusable = document.querySelectorAll(".flip-card");
	  let index = Array.from(focusable).indexOf(document.activeElement);

	  // Move focus left
	  if (kc === 37 || k === "ArrowLeft") {
	    if (index > 0) focusable[index - 1].focus();
	    e.preventDefault();
	  }

	  // Move focus right
	  if (kc === 39 || k === "ArrowRight") {
	    if (index < focusable.length - 1) focusable[index + 1].focus();
	    e.preventDefault();
	  }

	  // Enter key = click action
	  if (kc === 13 || k === "Enter") {
	    let card = document.activeElement;
	    let title = card.querySelector("h3")?.innerText || "No title";
	    alert("Card clicked: " + title);
	    e.preventDefault();
	  }
	});

//Banner section

window.onload = () => {
	  let currentSlide = 0;
	  const slides = document.querySelectorAll(".slide");
	  const contents = document.querySelectorAll(".content");
	  const intervalTime = 3000;
	  let slideInterval;

	  const showSlide = (index) => {
	    slides.forEach((s, i) => s.classList.toggle("active", i === index));
	    contents.forEach((c, i) => c.classList.toggle("active", i === index));
	  };

	  const nextSlide = () => {
	    currentSlide = (currentSlide + 1) % slides.length;
	    showSlide(currentSlide);
	  };

	  // Auto slide
	  const startSlide = () => (slideInterval = setInterval(nextSlide, intervalTime));
	  const stopSlide = () => clearInterval(slideInterval);

	  // Start
	  startSlide();

	  // Pause on hover
	  slides.forEach(slide => {
	    slide.addEventListener("mouseenter", stopSlide);
	    slide.addEventListener("mouseleave", startSlide);
	  });
	};


	// Function to toggle mobile menu
	document.addEventListener('DOMContentLoaded', () => {
		  const menuIcon = document.querySelector('.menu-icon');
		  const navMenu = document.getElementById('navMenu');

		  if(menuIcon && navMenu) {
		    menuIcon.addEventListener('click', () => {
		      navMenu.classList.toggle('open');
		    });

		    document.addEventListener('click', (event) => {
		      if (!navMenu.contains(event.target) && !menuIcon.contains(event.target)) {
		        navMenu.classList.remove('open');
		      }
		    });
		  }
		});


	


	
	// Get all focusable elements
	const teamMembers = [
	                     { name: "John Doe", role: "Designer", email: "john@example.com", img: "images/h2-team-1.png", backRole: "Designer" },
	                     { name: "Mike Ross", role: "Art Director", email: "mike@example.com", img: "images/h2-team-2.png", backRole: "Art Director" },
	                     { name: "Jane Doe", role: "CEO & Founder", email: "jane@example.com", img: "images/h2-team-3.png", backRole: "CEO & Founder" },
	                     { name: "Sarah Johnson", role: "Designer", email: "sarah@example.com", img: "images/h2-team-4.png", backRole: "Designer" },
	                     { name: "Alex Martin", role: "Project Manager", email: "alex@example.com", img: "images/h2-team-5.png", backRole: "Management" },
	                     { name: "Lisa Wong", role: "UI/UX Specialist", email: "lisa@example.com", img: "images/h2-team-1.png", backRole: "UI/UX" },
	                     { name: "David Kim", role: "Software Engineer", email: "david@example.com", img: "images/h2-team-2.png", backRole: "Engineering" },
	                     { name: "Emma Brown", role: "Marketing Head", email: "emma@example.com", img: "images/h2-team-3.png", backRole: "Marketing" }
	                     
	                   ];

	                   const container = document.getElementById("teamContainer");

	                   teamMembers.forEach(member => {
	                     const card = document.createElement("div");
	                     card.className = "flip-card";
	                     card.tabIndex = 0;

	                     card.innerHTML = `
	                       <div class="flip-card-inner">
	                         <div class="flip-card-front">
	                           <img src="${member.img}" alt="${member.name}">
	                           <div class="card-content">
	                             <h3>${member.name}</h3>
	                             <span class="title">${member.role}</span>
	                             <p>${member.email}</p>
	                             <p><button class="button">Contact</button></p>
	                           </div>
	                         </div>
	                         <div class="flip-card-back">
	                           <h3 class="blk">${member.name}</h3>
	                           <span class="blk">${member.backRole}</span>
	                           <img src="${member.img}" alt="${member.name}">
	                         </div>
	                       </div>
	                     `;
	                     container.appendChild(card);
	                   });

	//Form :-
	                   document.addEventListener("DOMContentLoaded", function() {
	                	   // Select all forms with class "contact-form"
	                	   const forms = document.querySelectorAll(".contact-form");

	                	   forms.forEach(form => {
	                	     const thankYouMessage = form.querySelector(".thank-you-message");

	                	     form.addEventListener("submit", function(e) {
	                	       e.preventDefault(); // Prevent page reload

	                	       // Check validity of the form
	                	       if (!form.checkValidity()) {
	                	         alert("Please fill all fields correctly.");
	                	         return;
	                	       }

	                	       // Show thank you message if exists
	                	       if (thankYouMessage) {
	                	         thankYouMessage.style.display = "block";
	                	       } else {
	                	         alert("Form submitted successfully!");
	                	       }

	                	       // Reset the form
	                	       form.reset();
	                	     });
	                	   });
	                	 });


	
	

