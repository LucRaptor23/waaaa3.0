const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");
const scene3 = document.getElementById("scene3");
const scene4 = document.getElementById("scene4");
const scene5 = document.getElementById("scene5");

const startButton = document.getElementById("startButton");
const continueButton = document.getElementById("continueButton");
const nextButton = document.getElementById("nextButton");

const music = document.getElementById("music");
const siuuu = document.getElementById("siuuu");

const questionTitle = document.getElementById("questionTitle");
const answers = document.getElementById("answers");

let currentQuestion = 0;

const questions = [

{
    question:"¿Me quieres? ",
    type:"yesno"
},

{
    question:"¿Quién es más down? ",
    type:"options",
    options:["Tú ","Yo ","Los dos "]
},

{
    question:"¿Quien es mas gozu? ",
    type:"options",
    options:["Dhemy ","Jhoan "]
},

{
    question:"¿Qué tan down eres? ",
    type:"slider"
},

{
    question:"¿Puedo seguir molestandote? ",
    type:"yesno"
},

{
    question:"¿Tomaras extracto de rana conmigo? ",
    type:"yesno"
}

];

startButton.addEventListener("click",()=>{

    music.play();

    scene1.classList.remove("active");
    scene2.classList.add("active");

});

continueButton.addEventListener("click",()=>{

    scene2.classList.remove("active");
    scene3.classList.add("active");

});

nextButton.addEventListener("click",()=>{

    scene3.classList.remove("active");
    scene4.classList.add("active");

    showQuestion();

});

function showQuestion(){

    answers.innerHTML="";

    let q=questions[currentQuestion];

    questionTitle.innerText=q.question;

    if(q.type=="yesno"){

        let yes=document.createElement("button");
        yes.className="answerBtn yesBtn";
        let no=document.createElement("button");
        no.className="answerBtn noBtn";

        yes.innerText="Siuuuuuuuuuuuuu";
        no.innerText="No PAPU :,v ";

        yes.onclick=()=>{

            siuuu.currentTime=0;
            siuuu.play();

            currentQuestion++;

            nextQuestion();

        };

        let scale=1;

        no.onmouseover=()=>{
const x = Math.random()*180-90;
const y = Math.random()*100-50;

no.style.transform=`translate(${x}px,${y}px)`;

scale+=0.15;
yes.style.transform=`scale(${scale})`;

        };

        answers.appendChild(yes);
        answers.appendChild(no);

    }

    else if(q.type=="options"){

        q.options.forEach(option=>{

            let btn=document.createElement("button");

btn.className="answerBtn optionBtn";

btn.innerText=option;

            btn.innerText=option;

            btn.onclick=()=>{

                currentQuestion++;

                nextQuestion();

            }

            answers.appendChild(btn);

        });

    }

    else{

        let slider=document.createElement("input");

        slider.type="range";
        slider.min=0;
        slider.max=100;
        slider.value=50;

        let button=document.createElement("button");

        button.innerText="Continuar";

        button.onclick=()=>{

            currentQuestion++;

            nextQuestion();

        }

        answers.appendChild(slider);
        answers.appendChild(document.createElement("br"));
        answers.appendChild(button);

    }

}

function nextQuestion(){

    if(currentQuestion<questions.length){

        showQuestion();

    }

    else{

        scene4.classList.remove("active");
        scene5.classList.add("active");

        createPetals();

    }

}

function createPetals(){

    setInterval(()=>{

        const petal=document.createElement("div");

        petal.className="fallPetal";

        petal.style.left=Math.random()*100+"vw";
        petal.style.animationDuration=4+Math.random()*4+"s";

        document.body.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },8000);

    },250);

}
