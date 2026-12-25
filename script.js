const widget1 = document.getElementById("widget1");

const widgetImages = [
    "images/widget.jpg",
    "images/widget1.jpg",
    "images/widget2.jpg",
    "images/widget3.jpg",
    "images/widget4.jpg",
    "images/widget5.jpg",
    "images/widget6.jpg"
];

let currentIndex = 0;
widget1.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= widgetImages.length){
        currentIndex = 0;
    }

    widget1.src = widgetImages[currentIndex];
});

// I tried to reuse my old code and this did not work.. idk how javascript works RAHHH