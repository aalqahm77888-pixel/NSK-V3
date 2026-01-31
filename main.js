// الانتقال الاحترافي بين الصفحات (Fade + Scale + Blur)
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {
    const href = this.getAttribute("href");
    if(href && !href.startsWith("#") && !href.startsWith("http")) {
      e.preventDefault();

      // إضافة overlay للانتقال
      let overlay = document.createElement("div");
      overlay.style.position = "fixed";
      overlay.style.top = "0";
      overlay.style.left = "0";
      overlay.style.width = "100%";
      overlay.style.height = "100%";
      overlay.style.background = "#0b0b2a";
      overlay.style.zIndex = "9999";
      overlay.style.transition = "all 0.7s ease";
      overlay.style.transform = "scale(0)";
      overlay.style.opacity = "0";
      document.body.appendChild(overlay);

      // تشغيل التحريك
      requestAnimationFrame(() => {
        overlay.style.transform = "scale(1)";
        overlay.style.opacity = "1";
      });

      setTimeout(() => {
        window.location.href = href;
      }, 700);
    }
  });
});

// Lightbox للصور
const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.createElement("div");
lightbox.id="lightbox";
document.body.appendChild(lightbox);

galleryImages.forEach(img=>{
  img.addEventListener("click",()=>{
    lightbox.style.display="flex";
    lightbox.innerHTML=`<img src="${img.src}">`;
  });
});

lightbox.addEventListener("click",()=>lightbox.style.display="none");