const d = document.querySelector("dialog");
d.onclick = () => d.close();
document.querySelectorAll("#dashboard img,#emr img").forEach((i) => {
  i.tabIndex = 0;
  i.role = "button";
  i.onclick = () => {
    d.replaceChildren(i.cloneNode());
    d.showModal();
  };
  i.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      i.click();
    }
  };
});
