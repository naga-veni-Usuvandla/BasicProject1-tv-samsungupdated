	const teamMembers = [
	                     { name: "John Doe", role: "Designer", email: "john@example.com", img: "../images/h2-team-1.png", backRole: "Designer" },
	                     { name: "Mike Ross", role: "Art Director", email: "mike@example.com", img: "../images/h2-team-2.png", backRole: "Art Director" },
	                     { name: "Jane Doe", role: "CEO & Founder", email: "jane@example.com", img: "../images/h2-team-3.png", backRole: "CEO & Founder" },
	                     { name: "Sarah Johnson", role: "Designer", email: "sarah@example.com", img: "../images/h2-team-4.png", backRole: "Designer" },
	                     { name: "Alex Martin", role: "Project Manager", email: "alex@example.com", img: "../images/h2-team-5.png", backRole: "Management" },
	                     { name: "Lisa Wong", role: "UI/UX Specialist", email: "lisa@example.com", img: "../images/h2-team-1.png", backRole: "UI/UX" },
	                     { name: "David Kim", role: "Software Engineer", email: "david@example.com", img: "../images/h2-team-2.png", backRole: "Engineering" },
	                     { name: "Emma Brown", role: "Marketing Head", email: "emma@example.com", img: "../images/h2-team-3.png", backRole: "Marketing" }
	                     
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
      
      
      
  	// Function to toggle mobile menu

  	document.addEventListener('DOMContentLoaded', () => {
  		  const menuIcon = document.querySelector('.menu-icon');
  		  const navMenu = document.getElementById('navMenu');

  		  if (menuIcon && navMenu) {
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