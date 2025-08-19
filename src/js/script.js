document.addEventListener("DOMContentLoaded", () => {
  // ===================================================================
  // ÁREA DE CONFIGURAÇÃO FÁCIL
  // ===================================================================
  const config = {
    // Altere para o seu link de checkout final
    checkoutUrl: "https://pay.cakto.com.br/jezs9zi_460504",

    // Altere para o seu domínio final. ESSENCIAL PARA SEO E COMPARTILHAMENTO
    siteUrl: "https://blackvault.cilentox.space",

    // Mensagem que será compartilhada
    shareMessage:
      "Confira o Black Vault! Acesso vitalício a ferramentas incríveis de marketing digital por um preço único: ",

    // Links de contato do rodapé
    instagramUrl: "https://www.instagram.com/blackvaultbr/",
    telegramUrl: "https://t.me/minhoca_69",
  };
  // ===================================================================

  // --- FUNÇÕES PRINCIPAIS ---

  /**
   * Aplica o link de checkout a todos os botões de compra.
   */
  function configurePurchaseButtons() {
    const purchaseButtons = document.querySelectorAll(".purchase-button");
    purchaseButtons.forEach((button) => {
      if (config.checkoutUrl) {
        button.href = config.checkoutUrl;
        button.target = "_blank";
        button.rel = "noopener noreferrer";
      }
    });
  }

  /**
   * Configura os links de compartilhamento social.
   */
  function configureShareLinks() {
    const encodedUrl = encodeURIComponent(config.siteUrl);
    const encodedMessage = encodeURIComponent(
      config.shareMessage + " " + config.siteUrl
    );

    const whatsappBtn = document.querySelector(".share-btn.whatsapp");
    if (whatsappBtn) {
      whatsappBtn.href = `https://api.whatsapp.com/send?text=${encodedMessage}`;
    }

    const telegramBtn = document.querySelector(".share-btn.telegram");
    if (telegramBtn) {
      telegramBtn.href = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(
        config.shareMessage
      )}`;
    }

    const copyLinkBtn = document.querySelector(".share-btn.copy-link");
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", (e) => {
        e.preventDefault();
        navigator.clipboard
          .writeText(config.siteUrl)
          .then(() => {
            const originalText = copyLinkBtn.innerHTML;
            copyLinkBtn.innerHTML =
              '<i class="fas fa-check"></i> Link Copiado!';
            setTimeout(() => {
              copyLinkBtn.innerHTML = originalText;
            }, 2000);
          })
          .catch((err) => {
            console.error("Erro ao copiar link: ", err);
          });
      });
    }
  }

  /**
   * Atualiza os links de contato do footer com base no config.
   */
  function configureFooterContacts() {
    const instaLink = document.querySelector(
      '.footer-contact a[aria-label="Instagram"]'
    );
    const telegramLink = document.querySelector(
      '.footer-contact a[aria-label="Telegram"]'
    );
    if (instaLink && config.instagramUrl) {
      instaLink.href = config.instagramUrl;
    }
    if (telegramLink && config.telegramUrl) {
      telegramLink.href = config.telegramUrl;
    }
  }

  // ... (outras funções como initializeAOS, initializeFAQAccordion, handleHeaderScroll permanecem as mesmas)

  function initializeAOS() {
    AOS.init({ duration: 800, once: true, offset: 100 });
  }
  function initializeFAQAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (item.open) {
          faqItems.forEach((otherItem) => {
            if (otherItem !== item) otherItem.open = false;
          });
        }
      });
    });
  }
  function handleHeaderScroll() {
    const header = document.getElementById("main-header");
    window.scrollY > 50
      ? header.classList.add("scrolled")
      : header.classList.remove("scrolled");
  }

  // --- EVENT LISTENERS E EXECUÇÃO ---
  window.addEventListener("scroll", handleHeaderScroll);

  initializeAOS();
  configurePurchaseButtons();
  initializeFAQAccordion();
  configureFooterContacts();
  configureShareLinks(); // Nova função sendo chamada
});
