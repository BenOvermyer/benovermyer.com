(() => {
	const article = document.querySelector(".blog-content");
	if (!article) return;

	const notes = [...article.querySelectorAll("[data-sidenote]")];
	if (notes.length === 0) return;

	const desktopLayout = window.matchMedia("(min-width: 1400px)");
	const layout = article.closest(".blog-layout");
	const rail = layout?.querySelector(".sidenote-rail-content");
	if (!layout || !rail) return;

	const list = document.createElement("ol");
	const endnotes = document.createElement("section");
	const heading = document.createElement("h2");
	endnotes.className = "sidenotes-endnotes";
	endnotes.setAttribute("aria-labelledby", "sidenotes-heading");
	heading.id = "sidenotes-heading";
	heading.textContent = "Side notes";
	endnotes.append(heading, list);

	for (const [index, note] of notes.entries()) {
		const number = index + 1;
		const id = note.id.slice("sidenote-".length);
		const reference = document.getElementById(`sidenote-ref-${id}`);
		const marker = note.querySelector(".sidenote-number");

		if (!reference || !marker) continue;

		reference.textContent = String(number);
		reference.setAttribute("aria-label", `Side note ${number}`);
		marker.textContent = `${number}.`;
		note.querySelector(".sidenote-backref")?.setAttribute(
			"aria-label",
			`Return to side note ${number} reference`,
		);
	}

	function placeNotes() {
		if (desktopLayout.matches) {
			heading.textContent = "Side notes";
			document.body.classList.add("has-sidenotes");
			layout.classList.add("has-sidenotes");
			for (const note of notes) {
				const id = note.id.slice("sidenote-".length);
				const reference = document.getElementById(`sidenote-ref-${id}`);
				note.style.removeProperty("inset-block-start");
				rail.append(note);
				if (reference) note.dataset.referenceId = reference.id;
			}
			endnotes.remove();
			positionRailNotes();
			return;
		}

		heading.textContent = "End notes";
		document.body.classList.remove("has-sidenotes");
		layout.classList.remove("has-sidenotes");
		list.replaceChildren();
		for (const note of notes) {
			note.style.removeProperty("inset-block-start");
			const item = document.createElement("li");
			item.append(note);
			list.append(item);
		}

		const firstFootnote = article.querySelector(".footnote-definition");
		article.insertBefore(endnotes, firstFootnote);
	}

	function positionRailNotes() {
		const railTop = rail.getBoundingClientRect().top;
		let nextTop = 0;

		for (const note of notes) {
			const reference = document.getElementById(note.dataset.referenceId);
			if (!reference) continue;

			const desiredTop = reference.getBoundingClientRect().top - railTop;
			const top = Math.max(desiredTop, nextTop);
			note.style.insetBlockStart = `${top}px`;
			nextTop = top + note.getBoundingClientRect().height + 16;
		}
	}

	placeNotes();
	desktopLayout.addEventListener("change", placeNotes);
	window.addEventListener("resize", () => {
		if (desktopLayout.matches) positionRailNotes();
	});
	const articleObserver = new ResizeObserver(() => {
		if (desktopLayout.matches) positionRailNotes();
	});
	articleObserver.observe(article);
	article.addEventListener("load", () => {
		if (desktopLayout.matches) positionRailNotes();
	}, true);
	if (document.fonts?.ready) {
		document.fonts.ready.then(() => {
			if (desktopLayout.matches) positionRailNotes();
		});
	}
})();
