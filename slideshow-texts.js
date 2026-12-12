let t_slideIndex = 1;
t_showSlides(t_slideIndex);

function t_plusSlides(n) {
    t_showSlides(t_slideIndex += n);
}

function t_currentSlide(n) {
    t_showSlides(t_slideIndex = n);
}

function t_showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    // let dots = document.getElementsByClassName("demo");
    // let captionText = document.getElementById("caption");
    let descriptions = document.getElementsByClassName("demoSlideText");
    

    if (n > slides.length) {t_slideIndex = 1}
    if (n < 1) {t_slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        descriptions[i].style.display = "none";
    }
    // for (i = 0; i < dots.length; i++) {
    //     dots[i].className = dots[i].className.replace(" active", "");
    // }
    slides[t_slideIndex-1].style.display = "block";
    descriptions[t_slideIndex-1].style.display = "block";
    // dots[t_slideIndex-1].className += " active";
    // captionText.innerHTML = dots[t_slideIndex-1].alt;
}