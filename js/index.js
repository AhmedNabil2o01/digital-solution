// loader script
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    loader.classList.add("loaded");
  });
//   scroll nav bar
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });


  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('.contact-button').forEach(button => {
      button.addEventListener('click', function () {
        const selectedService = this.getAttribute('data-service');
        const select = document.getElementById('serviceSelect');
  
        // scroll smoothly
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  
        if (select) {
          select.value = selectedService;
        }
      });
    });
  });

  

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
  
    if (!form) return; // أمان إضافي لو الفورم مش موجود
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const name = form.querySelector('input[placeholder="Your Name"]').value;
      const email = form.querySelector('input[placeholder="Your Email"]').value;
      const service = form.querySelector('#serviceSelect').value;
      const message = form.querySelector('textarea').value;
  
      const contactData = {
        name,
        email,
        service,
        message,
      };
  
      // حفظ الداتا في localStorage
      const savedMessages = JSON.parse(localStorage.getItem("messages") || "[]");
      savedMessages.push(contactData);
      localStorage.setItem("messages", JSON.stringify(savedMessages));
  
      alert("✅ Your message has been saved locally!");
      form.reset();
    });
  });
  