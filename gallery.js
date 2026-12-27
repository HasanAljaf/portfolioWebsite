const d = document.querySelector("dialog");
d.onclick = () => d.close();
document.querySelectorAll("#dashboard img,#emr img").forEach((i) => {
  i.tabIndex = 0;
  i.role = "button";
  i.onclick = () => {
    const zoomed = i.cloneNode();
    // Inside <picture>, src is only the fallback; show the image on screen.
    zoomed.src = i.currentSrc || i.src;
    d.replaceChildren(zoomed);
    d.showModal();
  };
  i.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      i.click();
    }
  };
});
