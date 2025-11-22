
// adding the sound
function keyClick(buttonValue)
{
    switch(buttonValue)
    {
        case "w":
            var audio=new Audio("sounds/tom-1.mp3");
            audio.play();
            break;
        case "a":
            var audio=new Audio("sounds/tom-2.mp3");
            audio.play();
            break;
        case "s":
            var audio=new Audio("sounds/tom-3.mp3");
            audio.play();
            break;
        case "d":
            var audio=new Audio("sounds/tom-4.mp3");
            audio.play();
            break;
        case "j":
            var audio=new Audio("sounds/snare.mp3");
            audio.play();
            break;
        case "k":
            var audio=new Audio("sounds/crash.mp3");
            audio.play();
            break;
        case "l":
            var audio=new Audio("sounds/kick-bass.mp3");
            audio.play();
            break;
        default:
            console.log(buttonValue);
    }
}
// adding the faded animation to the button
 function buttonAnimation(currentKey)
 {
    var activeButton=document.querySelector("."+currentKey);
    activeButton.classList.add("pressed");

    setTimeout(function(){
        activeButton.classList.remove("pressed");
    }),100;
 }

 // check the button preessed
document.querySelectorAll(".drum").forEach(btn=>{
    btn.addEventListener("click",function()
    {
        var buttonValue=this.innerHTML;
        keyClick(buttonValue);
        buttonAnimation(buttonValue);
    })
})

// check the key pressed
document.addEventListener("keypress",function(e){
    keyClick(e.key);
    buttonAnimation(e.key);
})
