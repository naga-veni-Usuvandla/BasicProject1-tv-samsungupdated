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
window.onload = function() {
	var currentSlide = 0;
	var slides = document.querySelectorAll(".slide");
	var contents = document.querySelectorAll(".content");

	function showSlide(index) {
	  // Remove active class
	  Array.prototype.forEach.call(slides, function(s) {
	    s.classList.remove("active");
	  });
	  Array.prototype.forEach.call(contents, function(c) {
	    c.classList.remove("active");
	  });

	  // Add active class to current
	  slides[index].classList.add("active");
	  contents[index].classList.add("active");
	}

	// Auto-slide every 3 seconds
	setInterval(function() {
	  currentSlide = (currentSlide + 1) % slides.length;
	  showSlide(currentSlide);
	}, 3000);

	};
	
	
	//menu icon

	// Function to toggle mobile menu
	function toggleMenu() {
	  const navMenu = document.getElementById('navMenu');
	  navMenu.classList.toggle('open');
	}

	// Optional: close menu if clicking outside (mobile)
	document.addEventListener('click', function(event) {
	  const navMenu = document.getElementById('navMenu');
	  const menuIcon = document.querySelector('.menu-icon');

	  if (!navMenu.contains(event.target) && !menuIcon.contains(event.target)) {
	    navMenu.classList.remove('open');
	  }
	});

	
	// Get all focusable elements
	const focusable = Array.from(document.querySelectorAll('[tabindex="0"]'));
	let currentIndex = 0;

	// Set initial focus
	focusable[currentIndex].focus();
	focusable[currentIndex].classList.add('focused');

	document.addEventListener('keydown', function(e) {
	  const key = e.keyCode;

	  // Remove focus style from current
	  focusable[currentIndex].classList.remove('focused');

	  if (key === 37) { // Left
	    currentIndex = (currentIndex - 1 + focusable.length) % focusable.length;
	  } else if (key === 39) { // Right
	    currentIndex = (currentIndex + 1) % focusable.length;
	  } else if (key === 38) { // Up
	    currentIndex = (currentIndex - 1 + focusable.length) % focusable.length;
	  } else if (key === 40) { // Down
	    currentIndex = (currentIndex + 1) % focusable.length;
	  } else if (key === 13) { // Enter / OK
	    focusable[currentIndex].click(); // Trigger action
	  } else if (key === 10009) { // RETURN / BACK
	    tizen.application.getCurrentApplication().exit();
	  }

	  // Add focus style to new element
	  focusable[currentIndex].focus();
	  focusable[currentIndex].classList.add('focused');
	});

