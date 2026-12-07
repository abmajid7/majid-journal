(() => {
  const form = document.querySelector("[data-search-form]");
  const results = document.querySelector("[data-search-results]");
  const status = document.querySelector("[data-search-status]");

  if (!form || !results || !status) return;

  const input = form.querySelector('input[name="q"]');
  const normalize = (value) => value
    .normalize("NFC")
    .toLocaleLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  let documentsPromise;

  const getDocuments = () => {
    if (!documentsPromise) {
      documentsPromise = fetch("/search.json")
        .then((response) => {
          if (!response.ok) throw new Error(`Search index request failed (${response.status}).`);
          return response.json();
        })
        .catch((error) => {
          documentsPromise = undefined;
          throw error;
        });
    }

    return documentsPromise;
  };

  const renderResults = async (term) => {
    const query = normalize(term);
    results.replaceChildren();

    if (!query) {
      status.textContent = "Enter a word or phrase to begin.";
      return;
    }

    status.textContent = "Searching…";

    try {
      const documents = await getDocuments();
      const matches = documents.filter((item) =>
        normalize(`${item.title} ${item.type} ${(item.categories || []).join(" ")} ${item.content}`).includes(query),
      );

      if (matches.length === 0) {
        status.textContent = "No matching entries were found.";
        return;
      }

      status.textContent = `${matches.length} ${matches.length === 1 ? "result" : "results"}`;
      const fragment = document.createDocumentFragment();

      matches.forEach((item) => {
        const row = document.createElement("li");
        const heading = document.createElement("h2");
        const link = document.createElement("a");
        const detail = document.createElement("p");
        const excerpt = document.createElement("p");

        link.href = item.url;
        link.textContent = item.title;
        heading.append(link);
        detail.className = "meta";
        detail.textContent = [item.type, item.date, item.demo ? "Demonstration content" : ""].filter(Boolean).join(" · ");
        excerpt.lang = item.lang || "en";
        excerpt.dir = item.dir || "auto";
        excerpt.textContent = item.content.slice(0, 220);
        row.append(heading, detail, excerpt);
        fragment.append(row);
      });

      results.append(fragment);
    } catch (error) {
      status.textContent = "Search is temporarily unavailable.";
      console.error(error);
    }
  };

  const initialTerm = new URLSearchParams(window.location.search).get("q") || "";
  input.value = initialTerm;
  if (initialTerm) renderResults(initialTerm);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const term = input.value.trim();
    const url = new URL(window.location.href);

    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");

    window.history.replaceState({}, "", url);
    renderResults(term);
  });
})();
