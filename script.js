/* =========================================================
   Interactions vanilla JavaScript
   Portfolio Ludovic NDI / NOLA
   ========================================================= */

(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const backToTop = document.querySelector(".back-to-top");

  /* ===============================
     Menu mobile
  =============================== */
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      navToggle.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("open")
      );
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ===============================
     Animations au scroll
  =============================== */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });
  }

  /* ===============================
     Compteurs animés
  =============================== */
  const counters = document.querySelectorAll("[data-count]");

  function animateCounter(counter) {
    const target = Number(counter.dataset.count || 0);
    const duration = 1500;
    const startTime = performance.now();

    function tick(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);

      counter.textContent = value.toString();

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = target.toString();
      }
    }

    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && counters.length > 0) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* ===============================
     Formulaire de contact + Firebase Firestore
  =============================== */
  const contactForm = document.querySelector("#contactForm");
  const formMessage = document.querySelector("#formMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameField = document.getElementById("name");
      const emailField = document.getElementById("email");
      const companyField = document.getElementById("company");
      const budgetField = document.getElementById("budget");
      const messageField = document.getElementById("message");

      const nom = nameField ? nameField.value.trim() : "";
      const email = emailField ? emailField.value.trim() : "";
      const entreprise = companyField ? companyField.value.trim() : "";
      const budget = budgetField ? budgetField.value : "";
      const message = messageField ? messageField.value.trim() : "";

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nom || !email || !message) {
        showFormMessage(
          "Veuillez renseigner votre nom, votre email et votre message.",
          "error"
        );
        return;
      }

      if (!emailPattern.test(email)) {
        showFormMessage("Veuillez entrer une adresse email valide.", "error");
        return;
      }

      if (budgetField && !budget) {
        showFormMessage("Veuillez sélectionner un budget.", "error");
        return;
      }

      const contactData = {
        nom: nom,
        email: email,
        entreprise: entreprise,
        budget: budget,
        message: message,
        dateCreation: new Date().toISOString()
      };

      if (typeof db !== "undefined") {
        db.collection("contacts")
          .add(contactData)
          .then(function () {
            showFormMessage("Votre message a bien été envoyé.", "success");
            contactForm.reset();
          })
          .catch(function (error) {
            console.error("Erreur Firestore :", error);
            showFormMessage(
              "Une erreur est survenue lors de l’envoi. Veuillez réessayer.",
              "error"
            );
          });
      } else {
        console.warn("Firestore n'est pas chargé sur cette page.");
        showFormMessage(
          "Le formulaire est valide, mais Firebase n’est pas encore connecté.",
          "error"
        );
      }
    });
  }

  function showFormMessage(text, type) {
    if (formMessage) {
      formMessage.textContent = text;
      formMessage.className = type === "success" ? "success-message" : "error-message";
    } else {
      alert(text);
    }
  }

  /* ===============================
     Chatbot IA simulé
  =============================== */
  const chatForm = document.querySelector("#chatForm");
  const chatInput = document.querySelector("#chatInput");
  const chatWindow = document.querySelector("#chatWindow");

  const botReplies = [
    "NOLA peut cadrer votre besoin, proposer une architecture claire et livrer une solution web fiable.",
    "Pour un site vitrine premium, l’objectif est de clarifier votre offre, renforcer votre crédibilité et convertir vos visiteurs.",
    "Pour une plateforme métier, il faut prioriser les parcours utilisateurs, la sécurité, les données et la maintenabilité.",
    "L’intégration IA peut automatiser le support, l’analyse de données, la génération de contenus ou les processus internes.",
    "Vous pouvez préciser votre secteur, votre objectif et votre budget pour obtenir une recommandation plus ciblée."
  ];

  function addChatMessage(text, type) {
    if (!chatWindow) return;

    const message = document.createElement("div");
    message.className = "chat-message " + (type || "bot");
    message.textContent = text;

    chatWindow.appendChild(message);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function saveChatbotInteraction(question, response) {
    if (typeof db === "undefined") {
      console.warn("Firestore n'est pas chargé pour le chatbot.");
      return;
    }

    db.collection("chatbot_interactions")
      .add({
        question: question,
        reponse: response,
        dateCreation: new Date().toISOString()
      })
      .then(function () {
        console.log("Interaction chatbot enregistrée.");
      })
      .catch(function (error) {
        console.error("Erreur chatbot Firestore :", error);
      });
  }

  if (chatForm && chatInput && chatWindow) {
    addChatMessage(
      "Bonjour. Je suis l’assistant NOLA. Quel type de projet souhaitez-vous lancer ?",
      "bot"
    );

    chatForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const userText = chatInput.value.trim();

      if (!userText) return;

      addChatMessage(userText, "user");
      chatInput.value = "";

      const botResponse =
        botReplies[Math.floor(Math.random() * botReplies.length)];

      window.setTimeout(function () {
        addChatMessage(botResponse, "bot");
        saveChatbotInteraction(userText, botResponse);
      }, 450);
    });
  }

  /* ===============================
     Bouton retour en haut
  =============================== */
  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.classList.toggle("visible", window.scrollY > 600);
    });

    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  /* ===============================
     Texte dynamique page d’accueil
  =============================== */
  const dynamicWord = document.querySelector(".dynamic-word");
  const words = ["identité", "crédibilité", "présence", "performance"];
  let wordIndex = 0;

  if (dynamicWord) {
    window.setInterval(function () {
      wordIndex = (wordIndex + 1) % words.length;
      dynamicWord.textContent = words[wordIndex];
    }, 2200);
  }
})();