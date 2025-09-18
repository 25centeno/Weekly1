// Global Variables //
var sum = 0;
var diff = 0;

var timeIsSet = 0;
var lives = 0;
var time = 0;
var score = 0;
var skips = 0;

// Functions //
function problem(value, returnToF){
    const output = document.getElementById("problem");
    var selection;
    var num1 = 0;
    var num2 = 0;
    sum = 0;

    function doProblem(){
        if (value == 1){
            selection = Math.round(Math.random()*2)
            if (selection <= 1){
                num1 = Math.round(Math.random()*10)-1;
                num2 = Math.round(Math.random()*10)-1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1+num2;
                output.innerHTML = num1+"+"+num2+"=?";
            } else if (selection > 1){
                num1 = Math.round(Math.random()*10)-1;
                num2 = Math.round(Math.random()*10)-1;

                if (num1 == -1){
                    num1 = 0;
                };
                    if (num2 == -1){
                    num2 = 0;
                };

                sum = num1-num2;
                output.innerHTML = num1+"-"+num2+"=?";
            };
        } else if (value == 2){
            selection = Math.round(Math.random()*5)
            if (selection <= 1){
                num1 = Math.round(Math.random()*100)-1;
                num2 = Math.round(Math.random()*100)-1;
                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1+num2;
                output.innerHTML = num1+"+"+num2+"=?";
            } else if (selection == 2){
                num1 = Math.round(Math.random()*100)-1;
                num2 = Math.round(Math.random()*100)-1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1-num2;
                output.innerHTML = num1+"-"+num2+"=?";
            } else if (selection == 3){
                num1 = Math.round(Math.random()*10)-1;
                num2 = Math.round(Math.random()*10)-1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1*num2;
                output.innerHTML = num1+"*"+num2+"=?";
            } else if (selection == 4){
                num1 = Math.round(Math.random()*10)-1;
                num2 = Math.round(Math.random()*8)+1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1 || num2 == 0){
                    num2 = 1;
                };

                sum = num1/num2;
                sum = Math.round(sum*100);
                sum = sum/100;
                output.innerHTML = num1+"/"+num2+"=?";
            } else if (selection > 4){
                num1 = Math.round(Math.random()*10)-1;
                num2 = Math.round(Math.random()*8)+1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1 || num2 == 0){
                    num2 = 1;
                };

                sum = num1%num2;
                output.innerHTML = num1+"%"+num2+"=?";
            };
        } else if (value == 3){
            selection = Math.round(Math.random()*5)
            if (selection <= 1){
                num1 = Math.round(Math.random()*1000)-1;
                num2 = Math.round(Math.random()*1000)-1;
                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1+num2;
                output.innerHTML = num1+"+"+num2+"=?";
            } else if (selection == 2){
                num1 = Math.round(Math.random()*1000)-1;
                num2 = Math.round(Math.random()*1000)-1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1-num2;
                output.innerHTML = num1+"-"+num2+"=?";
                console.log(sum);
            } else if (selection == 3){
                num1 = Math.round(Math.random()*100)-1;
                num2 = Math.round(Math.random()*10)-1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1){
                    num2 = 0;
                };

                sum = num1*num2;
                output.innerHTML = num1+"*"+num2+"=?";
            } else if (selection == 4){
                num1 = Math.round(Math.random()*100)-1;
                num2 = Math.round(Math.random()*8)+1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1 || num2 == 0){
                    num2 = 1;
                };

                sum = num1/num2;
                sum = Math.round(sum*100);
                sum = sum/100;
                output.innerHTML = num1+"/"+num2+"=?";
            } else if (selection > 4){
                num1 = Math.round(Math.random()*100)-1;
                num2 = Math.round(Math.random()*8)+1;

                if (num1 == -1){
                    num1 = 0;
                };
                if (num2 == -1 || num2 == 0){
                    num2 = 1;
                };

                sum = num1%num2;
                output.innerHTML = num1+"%"+num2+"=?";
            };
        };


        timer();
        if (skips > 0){
            document.getElementById("skip").removeAttribute("disabled");
        };
        document.getElementById("input").removeAttribute("disabled");
        document.getElementById("go").removeAttribute("disabled");
    };

    output.innerHTML = "";
    if (lives > 0){
        if (returnToF != 1){
            setTimeout(() => {
                output.innerHTML = "Problem In 3"
            }, 1000);
            setTimeout(() => {
                output.innerHTML = "Problem In 2"
            }, 2000);
            setTimeout(() => {
                output.innerHTML = "Problem In 1"
            }, 3000);
            setTimeout(() => {
                output.innerHTML = "Go!"
            }, 4000);
            setTimeout(() => {
                doProblem();             
            }, 5000);
        } else {
            setTimeout(() => {
                doProblem();
            }, 1000);
        };
    } else {
        timeIsSet = 0;
        setTimeout(() => {
            output.innerHTML = "Game Over"

            const easy = document.getElementById("easyMode");
            const normal = document.getElementById("normalMode");
            const hard = document.getElementById("hardMode");

            easy.style.color = "white";
            easy.removeAttribute("disabled");
            normal.style.color = "white";
            normal.removeAttribute("disabled");
            hard.style.color = "white";
            hard.removeAttribute("disabled");
        }, 1000);
    };
};

function timer(){
    if (timeIsSet == 1){
        timeIsSet = 2;

        const timerActive = setInterval(() => {
            time = time + 1
            document.getElementById("time").innerHTML = time;
            if (timeIsSet == 0){
                clearInterval(timerActive);
                document.getElementById("time").innerHTML = time;
            }
        }, 1000);
    };
};

function awnser(value){
    var input = document.getElementById("input");
    var go = document.getElementById("go");
    var skip = document.getElementById("skip");

    var skipsElement = document.getElementById("skips");
    var livesElement = document.getElementById("lives");
    var scoreElement = document.getElementById("score");

    var cow = document.getElementById("correctOrWrong");

    input.setAttribute("disabled", true);
    go.setAttribute("disabled", true);
    skip.setAttribute("disabled", true);

    if (value == 0){
        cow.innerHTML = "Skipping..."
        skips = skips - 1;
        skipsElement.innerHTML = skips
    } else {
        if (input.value == sum){
            cow.innerHTML = "Correct! (+10 Score)";
            cow.style.backgroundColor = "lightgreen";

            score = score + 10;
            scoreElement.innerHTML = score;

            input.value = "";
        } else {
            cow.innerHTML = "Wrong! (-1 Life)";
            cow.style.backgroundColor = "lightcoral";

            lives = lives - 1;
            livesElement.innerHTML = lives;

            input.value = "";
        }
    };

    setTimeout(() => {
        problem(diff, 1);
        cow.style.backgroundColor = "lightgray";
        cow.innerHTML = "Waiting...";
    }, 1000);
};

function difficulty(value){
    const easy = document.getElementById("easyMode");
    const normal = document.getElementById("normalMode");
    const hard = document.getElementById("hardMode");

    diff = value;

    if (value == 1){
        easy.setAttribute("disabled", true);
        normal.setAttribute("disabled", true);
        hard.setAttribute("disabled", true);

        easy.style.color = "lime";
        normal.style.color = "transparent";
        hard.style.color = "transparent";

        skips = 10;
        lives = 5;
        score = 0;
        time = 0;
        timeIsSet = 1;

        document.getElementById("lives").innerHTML = lives;
        document.getElementById("skips").innerHTML = skips;
        document.getElementById("score").innerHTML = score;
        document.getElementById("time").innerHTML = time;

        problem(1, 0);
    } else if (value == 2){
        easy.setAttribute("disabled", true);
        normal.setAttribute("disabled", true);
        hard.setAttribute("disabled", true);

        easy.style.color = "transparent";
        normal.style.color = "orange";
        hard.style.color = "transparent";

        skips = 3;
        lives = 3;
        score = 0;
        time = 0;
        timeIsSet = 1;

        document.getElementById("lives").innerHTML = lives;
        document.getElementById("skips").innerHTML = skips;
        document.getElementById("score").innerHTML = score;
        document.getElementById("time").innerHTML = time;

        problem(2, 0);
    } else if (value == 3){
        easy.setAttribute("disabled", true);
        normal.setAttribute("disabled", true);
        hard.setAttribute("disabled", true);

        easy.style.color = "transparent";
        normal.style.color = "transparent";
        hard.style.color = "crimson";

        skips = 0;
        lives = 1;
        score = 0;
        time = 0;
        timeIsSet = 1;

        document.getElementById("lives").innerHTML = lives;
        document.getElementById("skips").innerHTML = skips;
        document.getElementById("score").innerHTML = score;
        document.getElementById("time").innerHTML = time;

        problem(3, 0);
    };
};