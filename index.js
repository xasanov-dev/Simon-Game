let buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
function playSound(name) {
    let audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}
 let stared = false;
 let level = 0;

function nextSequence() {
    randomNumber = Math.floor(Math.random() * 4);
    let randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor);

    level++;
    $("#level-title").text("Level " + level);
    

}


let userClickedPattern = [];

function animatePress(currentColor) {
    $("#" + currentColor).addClass("pressed");
    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}
$(".btn").click(function() {
    let userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    console.log(userClickedPattern);
    checkAnswer(userClickedPattern.length - 1);
});

$(document).keypress(function() {
    if (!stared) {
        $("#level-title").text("Level " + level);   
        nextSequence();
        stared = true;
    } });
    function checkAnswer(currentLevel) {
     if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        console.log("success");
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function() {
                nextSequence();
            }, 1000);   
            userClickedPattern = [];
        }
     } 
        else {  
            console.log("wrong");
            playSound("wrong");
            $("body").addClass("game-over");
            setTimeout(function() {
                $("body").removeClass("game-over");
            }, 200);
            $("#level-title").text("Game Over, Press Any Key to Restart");
            startOver();
        }  
    }  
    function startOver() {
        level = 0;
        gamePattern = [];
        userClickedPattern = [];
        stared = false;
    }