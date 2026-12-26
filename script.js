function changeImage(){
    let displayImage = document.getElementById("image1");

    if (displayImage.src.match("images/widget.jpg")){
        displayImage.src = "images/widget1.jpg"
    } else {
        displayImage.src = "images/widget.jpg"
    }   
    if (displayImage.src.match("images/widget1.jpg")){
        displayImage.src = "images/widget2.jpg"
    } else { 
        displayImage.src = "images/widget1.jpg"
    }
}

// faaaaaaaaa ldfnasdjklfs