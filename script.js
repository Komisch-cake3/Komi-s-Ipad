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
    if (displayImage.src.match("images/widget2.jpg")){
        displayImage.src = "images/widget3.jpg"
    } else { 
        displayImage.src = "images/widget2.jpg"
    }
    if (displayImage.src.match("images/widget3.jpg")){
        displayImage.src = "images/widget4.jpg"
    } else { 
        displayImage.src = "images/widget3.jpg"
    }
    if (displayImage.src.match("images/widget4.jpg")){
        displayImage.src = "images/widget5.jpg"
    } else { 
        displayImage.src = "images/widget4.jpg"
    }
    if (displayImage.src.match("images/widget5.jpg")){
        displayImage.src = "images/widget6.jpg"
    } else { 
        displayImage.src = "images/widget5.jpg"
    }
    if (displayImage.src.match("images/widget6.jpg")){
        displayImage.src = "images/widget.jpg"
    } else { 
        displayImage.src = "images/widget6.jpg"
    }
}

// faaaaaaaaa ldfnasdjklfs