let canvas = document.getElementById("canvas");

/* ADD NEW SECTION */
document.getElementById("addSection").onclick = () => {
    let section = document.createElement("div");
    section.className = "section";
    section.draggable = true;
    section.innerHTML = `
        <span class="remove-btn" onclick="this.parentElement.remove()">
            <img src="delete.png" height="20">
        </span>
        <h2 contenteditable="true">New Section</h2>
        <p contenteditable="true">Type your content here...</p>
        <img src="images/profile.png" alt="">
    `;

    addDragEvents(section);
    canvas.appendChild(section);
};

/* DRAG AND DROP */
function addDragEvents(section) {
    section.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", section.outerHTML);
        section.classList.add("dragging");
        setTimeout(() => section.style.display = "none", 0);
    });

    section.addEventListener("dragend", e => {
        section.classList.remove("dragging");
        section.style.display = "block";
    });
}

canvas.addEventListener("dragover", e => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    const afterElement = getDragAfterElement(canvas, e.clientY);
    if (afterElement == null) {
        canvas.appendChild(dragging);
    } else {
        canvas.insertBefore(dragging, afterElement);
    }
});

function getDragAfterElement(container, y) {
    const elements = [...container.querySelectorAll(".section:not(.dragging)")];

    return elements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
        }
        return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

/* SAVE DESIGN (localStorage) */
document.getElementById("saveDesign").onclick = () => {
    localStorage.setItem("portfolioDesign", canvas.innerHTML);
    alert("Design Saved!");
};

/* LOAD DESIGN */
window.onload = () => {
    if (localStorage.getItem("portfolioDesign")) {
        canvas.innerHTML = localStorage.getItem("portfolioDesign");
        [...canvas.children].forEach(addDragEvents);
    }
};

/* EXPORT HTML */
document.getElementById("exportHTML").onclick = () => {
    let htmlContent = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>Exported Portfolio</title></head>
<body>${canvas.innerHTML}</body>
</html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "portfolio_export.html";
    link.click();
};
