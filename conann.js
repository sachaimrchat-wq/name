const whatsappNumber = "237699583173"; 
const whatsappForm = document.getElementById("whatsappForm"); 
whatsappForm.addEventListener("submit", function(event) {
     event.preventDefault();
     const countryCode = document.getElementById("countryCode").value; 
     const phone = document.getElementById("phone").value; 
     const message = document.getElementById("message").value; 
      if (phone.trim() === "") {
         alert("Veuillez entrer votre numéro de téléphone."); 
         return; 
        } 
        if (message.trim() === "") { 
            alert("Veuillez écrire votre message.");
             return; 
        } 
     const whatsappMessage = `Bonjour Conan Graphics Desing, Je vous contacte depuis votre site internet. Mon numéro : ${countryCode} ${phone} Mon message : ${message} Merci.`; 
     const encodedMessage = encodeURIComponent(whatsappMessage); 
     const whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + encodedMessage; 
     window.open( whatsappURL, "_blank" ); 
    }
  )
;    
     const decorations = document.querySelectorAll( ".background-decoration i" );
     document.addEventListener("mousemove", function(event) { 
     const mouseX = event.clientX / window.innerWidth - 0.5; 
      const mouseY = event.clientY / window.innerHeight - 0.5; 
      decorations.forEach(function(icon, index) { 
     const speed = (index + 1) * 3; 
     const moveX = mouseX * speed; 
     const moveY = mouseY * speed; 
     icon.style.transform = `translate(${moveX}px, ${moveY}px)`;
     }
    )
    ; 
}
)
;   
       const cards = document.querySelectorAll(".info-card"); 
       const cardObserver = new IntersectionObserver( function(entries) { 
        entries.forEach(function(entry) {
             if (entry.isIntersecting) { 
                entry.target.classList.add("visible"); 
            }
         })
         ; 
        }
        , 
        {
             threshold: 0.15 
            } 
        )
        ;  
        cards.forEach(function(card) { 
            cardObserver.observe(card); 
        }
    )
    ; 
     cards.forEach(function(card) { 
        card.style.opacity = "0"; 
        card.style.transform = "translateY(40px)"; 
        card.style.transition = "opacity 0.8s ease, transform 0.8s ease"; 
    }
)
; 
 const visibleCardObserver = new IntersectionObserver( function(entries) {
     entries.forEach(function(entry) {
         if (entry.isIntersecting) { 
            entry.target.style.opacity = "1";
             entry.target.style.transform = "translateY(0)"; 
            }
         }
        )
        ; 
    }
    , 
    {
         threshold: 0.15 
        } 
    )
    ; 
    cards.forEach(function(card) 
    { 
        visibleCardObserver.observe(card); 
    }
)
    ;