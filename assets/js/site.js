(() => {
  const siteHeader = document.querySelector("[data-site-header]");
  const menuToggle = siteHeader?.querySelector("[data-menu-toggle]");

  if (siteHeader && menuToggle) {
    siteHeader.dataset.menuReady = "true";

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      siteHeader.dataset.menuOpen = String(!isExpanded);
    });

    siteHeader.querySelectorAll(".site-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        siteHeader.dataset.menuOpen = "false";
      });
    });

    siteHeader.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.setAttribute("aria-expanded", "false");
        siteHeader.dataset.menuOpen = "false";
        menuToggle.focus();
      }
    });
  }

  const pageUrl = () => window.location.href;
  const status = (element, message) => {
    const container = element.closest("article, section") || document;
    const target = container.querySelector("[data-action-status]") || document.querySelector("[data-action-status]");
    if (target) target.textContent = message;
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();

    if (!copied) throw new Error("The browser could not copy the text.");
  };

  const quotationText = (root) => {
    const cardContent = root.querySelector("[data-quote-text]");
    const cardBlockquote = cardContent?.querySelector("blockquote");
    if (cardBlockquote) return cardBlockquote.innerText.trim();
    if (cardContent) return cardContent.innerText.trim();

    const blockquote = root.querySelector(".article-content blockquote");
    if (blockquote) return blockquote.innerText.trim();

    const content = root.querySelector(".article-content");
    const firstParagraph = Array.from(content?.querySelectorAll("p") || [])
      .map((paragraph) => paragraph.innerText.trim())
      .find(Boolean);
    return firstParagraph || content?.innerText.trim() || "";
  };

  document.addEventListener("click", async (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const copyLink = target?.closest("[data-copy-link]");
    const copyQuote = target?.closest("[data-copy-quote]");
    const copyFeaturedQuote = target?.closest("[data-copy-quote-from]");
    const shareLink = target?.closest("[data-share-link]");
    const randomLink = target?.closest("[data-random-discovery]");

    try {
      if (copyLink) {
        await copyText(pageUrl());
        status(copyLink, "Link copied.");
      } else if (copyQuote) {
        const quote = quotationText(document);
        if (!quote) throw new Error("No quotation is available to copy.");
        await copyText(quote);
        status(copyQuote, "Quotation copied.");
      } else if (copyFeaturedQuote) {
        const response = await fetch(copyFeaturedQuote.dataset.copyQuoteFrom);
        if (!response.ok) throw new Error(`Quotation request failed (${response.status}).`);
        const page = new DOMParser().parseFromString(await response.text(), "text/html");
        const quotation = quotationText(page);
        if (!quotation) throw new Error("No quotation is available to copy.");
        await copyText(quotation);
        status(copyFeaturedQuote, "Quotation copied.");
      } else if (shareLink) {
        const title = shareLink.dataset.shareTitle || document.querySelector("h1")?.innerText || document.title;
        const url = shareLink.dataset.shareUrl || pageUrl();
        if (navigator.share) await navigator.share({ title, url });
        else await copyText(url);
        status(shareLink, navigator.share ? "Shared." : "Link copied.");
      } else if (randomLink) {
        const response = await fetch("/search.json");
        if (!response.ok) throw new Error(`Content index request failed (${response.status}).`);
        const documents = await response.json();
        const candidates = documents.filter((item) =>
          ["reflections", "quotations"].includes(item.type.toLocaleLowerCase()),
        );
        if (candidates.length === 0) {
          status(randomLink, "There are no thoughts or quotations to discover yet.");
          return;
        }
        window.location.assign(candidates[Math.floor(Math.random() * candidates.length)].url);
      }
    } catch (error) {
      if (copyLink || copyQuote || copyFeaturedQuote || shareLink || randomLink) {
        status(target, "That action could not be completed.");
        console.error(error);
      }
    }
  });
})();
