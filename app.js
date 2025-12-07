import { musicList } from "./data.js";
let audio = document.getElementById("audio")
let musicBody = document.getElementById("musicBody")
let play = document.getElementsByClassName("buttons")[1]
let pause = document.getElementsByClassName("buttons")[2]
let forward = document.getElementsByClassName("buttons")[3]
let backward = document.getElementsByClassName("buttons")[0];
let range = document.getElementById("range")
let time = document.getElementById("time")
let i = 0
window.addEventListener("DOMContentLoaded",()=> {
    addUi(i)
})
function addUi(i) {
    musicBody.innerHTML = `
    <img src="./images/${musicList[i].imagePath}" alt="" class="w-[220px] h-[220px] mt-[30px] rounded-[10px] object-cover">

  <marquee direction="right" class="text-[white] font-[600] ml-[7px] mt-[10px] text-[18px]">${musicList[i].musicName}</marquee>
    `;

    audio.src = `./audios/${musicList[i].musicPath}`
    range.max = musicList[i].duration
}


play.addEventListener("click",()=> {
    audio.play()
    play.style="display:none"
    pause.style="display:inline"
})

pause.addEventListener("click",()=> {
    audio.pause()
    pause.style = "display:none";
    play.style = "display:inline";
})

forward.addEventListener("click",()=> {

    if(i==1) {
        i = 0
    } else{
        i++
    }
    
    addUi(i)
    audio.play();
    play.style = "display:none";
    pause.style = "display:inline";
})

backward.addEventListener("click", () => {
  if (i == 0) {
    i = 1;
  } else {
    i--;
  }

  addUi(i);
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});

range.addEventListener("change", () => {
  audio.currentTime = range.value;
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});


audio.addEventListener("timeupdate",()=> {
    range.value = audio.currentTime
    let min = Math.trunc(audio.currentTime / 60)
    let sec = Math.trunc(audio.currentTime % 60)
    time.innerHTML = ` ${min >= 10 ? min : "0" + min}:${sec >= 10 ? sec : "0" + sec}`
})

audio.addEventListener("ended",()=> {
     if (i == 1) {
       i = 0;
     } else {
       i++;
     }

     addUi(i);
     audio.play();
     play.style = "display:none";
     pause.style = "display:inline";
    
})





