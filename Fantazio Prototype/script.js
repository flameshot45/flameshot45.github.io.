// ADVENTURES OF FANTAZIO
// Prototype Interface 



let seconds = 0;



// TIMER



function startTimer(){

    const timer =
    document.getElementById("game-time");


    setInterval(()=>{

        seconds++;


        let hours =
        Math.floor(seconds / 3600);


        let minutes =
        Math.floor((seconds % 3600) / 60);


        let secs =
        seconds % 60;



        timer.textContent =

        `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;



    },1000);


}





// PANEL CONTENT



function openPanel(tab){


const overlay =
document.getElementById("overlay");


const panel =
document.getElementById("panel");



let content = "";




switch(tab){



case "Items":


content = `


<div class="panel-box">

<b>Astral Elixir</b>

<br>

Quantity: x3

<br>

Effect: Restores 80 HP

</div>


<div class="panel-box">

<b>Vial of Chakra</b>

<br>

Quantity: x5

<br>

Effect: Restores 60 Mana

</div>


<div class="panel-box">

<b>Void Shard</b>

<br>

A mysterious fragment of unknown origin.

</div>


`;

break;





case "Equipment":


content = `


<div class="panel-box">

<b>Kezess</b>

<br>

Weapon: Veilwood Staff

<br>

Bonus: +18 INT

</div>



<div class="panel-box">

<b>Grimul</b>

<br>

Weapon: Rust-Fang Blade

<br>

Bonus: +20 STR

</div>



<div class="panel-box">

<b>Shinra</b>

<br>

Weapon: Tideglass Spear

<br>

Bonus: +15 INT

</div>


`;

break;






case "Abilities":


content = `


<div class="panel-box">

<b>Aether Lance</b>

<br>

Cost: 20 MP

<br>

Pierces enemies with condensed energy.

</div>


<div class="panel-box">

<b>Shield Wall</b>

<br>

Cost: 15 MP

<br>

Blocks incoming attacks.

</div>



<div class="panel-box">

<b>Deep Current</b>

<br>

Cost: 35 MP

<br>

Creates a powerful water attack.

</div>


`;

break;







case "Quests":


content = `


<div class="panel-box">

<b>Main Quest:</b>

<br>

The Seeker's Design

<br><br>

Descend into The Old Grotto and uncover Fantazio's forgotten power.

</div>



<div class="panel-box">

<b>Personal Quest:</b>

<br>

Master The Hunger

<br>

Status: Active

</div>


`;

break;







case "Status":


content = `


<div class="panel-box">

<b>Kezess</b>

<br>

Class: Mage

<br>

HP: 145 / 145

<br>

Mana: 100 / 100

<br>

Level: 5

</div>



<div class="panel-box">

<b>Grimul</b>

<br>

Class: Guardian

<br>

HP: 185 / 185

<br>

Mana: 120 / 120

<br>

Level: 6

</div>



<div class="panel-box">

<b>Shinra</b>

<br>

Class: Mystic

<br>

HP: 130 / 130

<br>

Mana: 150 / 150

<br>

Level: 5

</div>


`;

break;







case "Map":


content = `


<div class="panel-box">


<b>World Map</b>


<br><br>


Current Location:

<br>

The Old Grotto


<br><br>


Region:

<br>

Fantazio Realm


</div>


`;

break;








case "Config":


content = `


<div class="panel-box">

Display Settings

<br>

- Fullscreen

<br>

- Brightness

</div>



<div class="panel-box">

Audio Settings

<br>

- Music

<br>

- Effects

</div>


<div class="panel-box">

Game Settings

<br>

- Controls

</div>


`;

break;



}





panel.innerHTML = `


<button class="close" id="close-panel">

X

</button>



<h2>${tab}</h2>



${content}


`;





overlay.classList.add("open");




document
.getElementById("close-panel")
.addEventListener(
"click",
closePanel
);



}







// CLOSE PANEL


function closePanel(){


document
.getElementById("overlay")
.classList.remove("open");


}







// INITIALIZE



function init(){


startTimer();




document
.querySelectorAll(".menu li")
.forEach(item=>{


item.addEventListener(
"click",
()=>{


document
.querySelectorAll(".menu li")
.forEach(x=>x.classList.remove("active"));



item.classList.add("active");



openPanel(item.dataset.tab);


});


});






document
.getElementById("overlay")
.addEventListener(
"click",
(e)=>{


if(e.target.id==="overlay"){

closePanel();

}


});



}




document.addEventListener(
"DOMContentLoaded",
init
);