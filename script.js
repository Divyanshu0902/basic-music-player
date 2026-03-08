// ===== SONG FILE LIST =====
// yahan sirf filenames likho

const files = [
"BAM BAM BHOLE_ Siddharth Mohan _ Bawa Gulzar _ Bhushan Kumar(MP3_160K).mp3",
"Hanuman Chalisa With Lyrics _ हनुमान चालीसा _ Jai hanuman Gyan Gun Sagar _  Traditional(MP3_160K).mp3",
"Har Har Mahadev (Video) Sachet Tandon_ Parampara Tandon _ DJ Shadow Dubai _ Bhushan Kumar(MP3_160K).mp3",
"Jubin Nautiyal_ Main Balak Tu Mata _ Gulshan Kumar _ Manan B _ Manoj M _ Akanksha P _ Bhushan Kumar(MP3_160K).mp3",
"Jubin Nautiyal_ Main Balak Tu Mata LoFi Mix By KEDROCK _ SD Style _ Manan Bhardwaj_ Manoj Muntashir(MP3_160K).mp3",
"Jubin Nautiyal_ Mere Ghar Ram Aaye Hain _ Payal Dev _ Manoj Muntashir_ Dipika C_ Lovesh N _Bhushan K(MP3_160K).mp3",
"Jubin Nautiyal_ Meri Maa Ke Barabar Koi Nahi _ Payal Dev _ Manoj Muntashir _ Lovesh N _Bhushan Kumar(MP3_160K).mp3",
"Jubin Nautiyal_ Meri Mai _ Payal Dev_ Manoj Muntashir_ Lovesh Nagar _ Hindi Song _ Bhushan Kumar(MP3_160K).mp3",
"Mere Bhole Nath (Video) Jubin Nautiyal _ Payal Dev_ Vishal Bagh _ Devotional Song _ Bhushan Kumar(MP3_160K).mp3",
"Mourya Re (Remix) - Ganpati Visarjan_ Shah Rukh Khan _ Kedrock_ SD Style _ Don(MP3_160K).mp3",
"songs/Om Jai Jagdish Hare Aarti Ft. Divya Khosla Kumar _ Gulshan Kumar _ Manan B_ Rajeev K _ Bhushan Kumar(MP3_160K).mp3",


];


// ===== PLAYLIST OBJECT AUTO GENERATION =====

const playlist = files.map(file => ({
title: file.replace(".mp3","").replaceAll("-", " "),
artist: "Unknown",
src: "songs/" + file
}));



// ===== ELEMENT REFERENCES =====

const audio = new Audio();

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("song-title");
const artist = document.getElementById("song-artist");

const progressBar = document.getElementById("progress-bar");

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const playlistElement = document.getElementById("playlist");



let currentSongIndex = 0;
let isPlaying = false;



// ===== LOAD SONG =====

function loadSong(index){

const song = playlist[index];

audio.src = song.src;

title.textContent = song.title;
artist.textContent = song.artist;

highlightCurrentSong();

}



// ===== PLAY SONG =====

function playSong(){

audio.play();
isPlaying = true;

playBtn.textContent = "⏸";

}



// ===== PAUSE SONG =====

function pauseSong(){

audio.pause();
isPlaying = false;

playBtn.textContent = "▶";

}



// ===== NEXT SONG =====

function nextSong(){

currentSongIndex++;

if(currentSongIndex >= playlist.length){
currentSongIndex = 0;
}

loadSong(currentSongIndex);
playSong();

}



// ===== PREVIOUS SONG =====

function prevSong(){

currentSongIndex--;

if(currentSongIndex < 0){
currentSongIndex = playlist.length - 1;
}

loadSong(currentSongIndex);
playSong();

}



// ===== UPDATE PROGRESS BAR =====

audio.addEventListener("timeupdate", ()=>{

const progress = (audio.currentTime / audio.duration) * 100;

progressBar.value = progress || 0;

currentTimeEl.textContent = formatTime(audio.currentTime);
durationEl.textContent = formatTime(audio.duration);

});



// ===== SEEK SONG =====

progressBar.addEventListener("input", ()=>{

const seekTime = (progressBar.value / 100) * audio.duration;

audio.currentTime = seekTime;

});



// ===== FORMAT TIME =====

function formatTime(time){

if(isNaN(time)) return "0:00";

const minutes = Math.floor(time / 60);
const seconds = Math.floor(time % 60);

return minutes + ":" + (seconds < 10 ? "0"+seconds : seconds);

}



// ===== RENDER PLAYLIST =====

function renderPlaylist(){

playlistElement.innerHTML = "";

playlist.forEach((song,index)=>{

const li = document.createElement("li");

li.textContent = song.title + " - " + song.artist;

li.addEventListener("click",()=>{

currentSongIndex = index;
loadSong(index);
playSong();

});

playlistElement.appendChild(li);

});

}



// ===== HIGHLIGHT CURRENT SONG =====

function highlightCurrentSong(){

const items = playlistElement.querySelectorAll("li");

items.forEach((item,i)=>{

item.style.background = i === currentSongIndex ? "#333" : "transparent";

});

}



// ===== BUTTON EVENTS =====

playBtn.addEventListener("click", ()=>{

if(isPlaying){
pauseSong();
}else{
playSong();
}

});

nextBtn.addEventListener("click", nextSong);

prevBtn.addEventListener("click", prevSong);



// ===== AUTO NEXT =====

audio.addEventListener("ended", nextSong);



// ===== INIT =====

renderPlaylist();
loadSong(currentSongIndex);