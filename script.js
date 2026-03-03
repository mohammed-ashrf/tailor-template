

var preloader = document.getElementsByClassName("preloader")[0]

window.onload = function(){

    setTimeout(function(){

        preloader.style.transition = "opacity 300ms"
        preloader.style.opacity = 0;


        setTimeout(function(){

            preloader.style.display = "none"

        }, 400)
    }, 1000)

}



var headerContainer = document.getElementsByClassName("header__container")[0];
var offers = document.getElementsByClassName("offer");
var gotoTopButton = document.querySelector("#goToTop");

window.onscroll = function(){

    if(scrollY  > 420){
        headerContainer.classList.add("fixed-bar");
    }

    else{
        headerContainer.classList.remove("fixed-bar")
    }

    if(scrollY > 600){
        gotoTopButton.style.display = "block"
    }else{
        gotoTopButton.style.display = "none"
    }

}

gotoTopButton.addEventListener("click", function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
});



var main = document.getElementsByTagName("main")[0];
var serviceItems = document.querySelectorAll(".service__item");
var servicesContanier = document.querySelector(".services");
var swipper = document.querySelector(".swipper");
var paginationItems = document.querySelectorAll(".pagination__item");
var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry) {

        if (entry.target === main && entry.isIntersecting) {
            offers[0].style.animation = "fadeInUp 1.5s forwards";
            offers[1].style.animation = "fadeInUp 1.5s 0.4s forwards";
            offers[2].style.animation = "fadeInUp 1.5s 0.8s forwards";
        }

        if (entry.target === servicesContanier && entry.isIntersecting) {
            serviceItems[0].style.animation = "fadeInUp 1.5s forwards";
            serviceItems[0].style.animationDelay = "0s";

            serviceItems[1].style.animation = "fadeInUp 1.5s forwards";
            serviceItems[1].style.animationDelay = "0.4s";

            serviceItems[2].style.animation = "fadeInUp 1.5s forwards";
            serviceItems[2].style.animationDelay = "0.8s";

            serviceItems[3].style.animation = "fadeInUp 1.5s forwards";
            serviceItems[3].style.animationDelay = "1.2s";
        }

        if (entry.target === swipper && entry.isIntersecting) {
            var interval = setInterval(function() {
                swipper.style.animation = "none";
                swipper.offsetHeight;
                swipper.style.animation = "slide 1s forwards";
                paginationItems[0].classList.toggle("active");
                paginationItems[1].classList.toggle("active");
            }, 3000);
            swipper.interval = interval;
        }

        if (!entry.isIntersecting) {
            if (entry.target === swipper) {
                clearInterval(swipper.interval);
            }
        }

    });
});

observer.observe(main);
observer.observe(servicesContanier);
observer.observe(swipper);

var nextButton = document.querySelector(".button__next");
var prevButton = document.querySelector(".button__prev");

nextButton.addEventListener("click", function() {
    clearInterval(swipper.interval);
    swipper.style.animation = "none";
    swipper.offsetHeight;
    swipper.style.animation = "slide 1s forwards";
    paginationItems[0].classList.toggle("active");
    paginationItems[1].classList.toggle("active");
});

prevButton.addEventListener("click", function() {
    clearInterval(swipper.interval);
    swipper.style.animation = "none";
    swipper.offsetHeight;
    swipper.style.animation = "slideBack 1s forwards";
    paginationItems[0].classList.toggle("active");
    paginationItems[1].classList.toggle("active");
});