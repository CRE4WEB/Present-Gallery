// Animated sidebar interactions
(function () {
	const onReady = (fn) => {
		if (document.readyState === "complete" || document.readyState === "interactive") {
			setTimeout(fn, 0);
		} else {
			document.addEventListener("DOMContentLoaded", fn);
		}
	};

	onReady(() => {
		const body = document.body;
		const sidebar = document.getElementById("sidebar");
		const toggleBtn = document.getElementById("sidebarToggle");
		const backdrop = document.getElementById("sidebarBackdrop");

		if (!sidebar || !toggleBtn || !backdrop) return;

		const getFocusable = (root) => Array.from(
			root.querySelectorAll(
				'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
			)
		).filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));

		const open = () => {
			body.classList.add("sidebar-open");
			sidebar.setAttribute("aria-hidden", "false");
			toggleBtn.setAttribute("aria-expanded", "true");
			backdrop.hidden = false;

			const focusables = getFocusable(sidebar);
			if (focusables.length) focusables[0].focus();
		};

		const close = () => {
			body.classList.remove("sidebar-open");
			sidebar.setAttribute("aria-hidden", "true");
			toggleBtn.setAttribute("aria-expanded", "false");
			backdrop.hidden = true;
			toggleBtn.focus();
		};

		const toggle = () => (body.classList.contains("sidebar-open") ? close() : open());

		// Event wiring
		toggleBtn.addEventListener("click", toggle);
		backdrop.addEventListener("click", close);

		// ESC to close; basic focus trap when open
		document.addEventListener("keydown", (e) => {
			if (!body.classList.contains("sidebar-open")) return;
			if (e.key === "Escape") {
				e.preventDefault();
				close();
				return;
			}
			if (e.key === "Tab") {
				const focusables = getFocusable(sidebar);
				if (focusables.length === 0) return;
				const first = focusables[0];
				const last = focusables[focusables.length - 1];
				const active = document.activeElement;
				if (e.shiftKey && active === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && active === last) {
					e.preventDefault();
					first.focus();
				}
			}
		});
	});
})();
