document.querySelectorAll(".butterfly").forEach(function(el){

    el.addEventListener("mouseover", function(){

        const x = Math.random() * 850;
        const y = Math.random() * 450;

        el.style.left = x + "px";
        el.style.top = y + "px";

    });

});

document.querySelectorAll(".foo").forEach(function(el){

    el.addEventListener("mouseover", function(){

        const x = 360 + Math.random() * 450;
        const y = 190 + Math.random() * 120;

        el.style.left = x + "px";
        el.style.top = y + "px";

    });

});