let alarmTime = "";
let alarmSound = document.getElementById("alarmSound");

function setAlarm(){

    alarmTime = document.getElementById("alarmTime").value;

    document.getElementById("status").innerHTML =
        "Alarm Set for " + alarmTime;

    checkAlarm();
}

function checkAlarm(){

    setInterval(() => {

        let now = new Date();

        let currentTime =
            now.getHours().toString().padStart(2,'0')
            + ":" +
            now.getMinutes().toString().padStart(2,'0');

        if(currentTime === alarmTime){

            alarmSound.play();

            startVoiceRecognition();
        }

    },1000);
}

function startVoiceRecognition(){

    let recognition =
        new webkitSpeechRecognition();

    recognition.continuous = true;

    recognition.onresult = function(event){

        let transcript =
            event.results[event.results.length -1][0]
            .transcript
            .toLowerCase();

        console.log(transcript);

        if(transcript.includes("hey buddy stop")){

            alarmSound.pause();

            alarmSound.currentTime = 0;

            document.getElementById("status")
                .innerHTML = "Alarm Stopped";

            recognition.stop();
        }
    };

    recognition.start();
}