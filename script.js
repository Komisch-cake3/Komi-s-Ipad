var currentImg = 0;
const images = [
    "images/widget.jpg",
    "images/widget1.jpg",
    "images/widget2.jpg",
    "images/widget3.jpg",
    "images/widget6.jpg"
];

function changeImage(){
    const displayImage = document.getElementById("image1");
    currentImg = (currentImg + 1) % images.length;
    
    const selectedImage = images[currentImg];
    displayImage.src = selectedImage;
}

const images2 = [
    "images/smallwidget.jpg",
    "images/smallwidget1.jpg",
    "images/smallwidget2.jpg",
    "images/smallwidget5.jpg",
    "images/smallwidget6.jpg",
    "images/smallwidget7.jpg",
    "images/smallwidet8.jpg"
];

function changeImage2(){
    const displayImage = document.getElementById("image2");
    currentImg = (currentImg + 1) % images2.length;
    
    const selectedImage = images2[currentImg];
    displayImage.src = selectedImage;
}