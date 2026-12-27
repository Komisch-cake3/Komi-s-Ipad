var currentImg = 0;
const images = [
    "images/widget.jpg",
    "images/widget1.jpg",
    "images/widget2.jpg",
    "images/widget3.jpg",
    "images/widget4.jpg",
    "images/widget5.jpg",
    "images/widget6.jpg"
];

function changeImage(){
    const displayImage = document.getElementById("image1");
    currentImg = (currentImg + 1) % images.length;
    
    const selectedImage = images[currentImg];
    displayImage.src = selectedImage;
}