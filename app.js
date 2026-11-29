document.querySelectorAll("[data-checklist]").forEach((form) => {
	const checkboxes = [...form.querySelectorAll('input[type="checkbox"]')];
	const progress = form.querySelector("[data-progress]");
	const progressLabel = form.querySelector("[data-progress-label]");
	const resetButton = form.querySelector("[data-reset]");

	function updateProgress() {
		const checkedCount = checkboxes.filter((checkbox) => checkbox.checked).length;

		progress.max = checkboxes.length || 1;
		progress.value = checkedCount;
		progressLabel.textContent =
			checkedCount + " of " + checkboxes.length + " items checked";
	}

	checkboxes.forEach((checkbox) => {
		checkbox.addEventListener("change", updateProgress);
	});

	resetButton.addEventListener("click", () => {
		checkboxes.forEach((checkbox) => {
			checkbox.checked = false;
		});
		updateProgress();
	});

	updateProgress();
});

document.querySelectorAll("[data-print]").forEach((button) => {
	button.addEventListener("click", () => {
		window.print();
	});
});
