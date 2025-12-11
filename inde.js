let hanG = document.querySelector('.hang-man')
let afterTh = document.querySelector('.afterThis')
let btns = document.querySelector('.theBtn')
let theMan = document.querySelector('.theMan')


let wrongGuess = 0
function hang(){
 
 const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)]

let  wor = word.split('').map(()=>`
 <div class = 'letters'>
 <li class="letter">_</li>
 
</div>
 `).join("");
 
let maxGuess = 6

 hanG.innerHTML = `<h1>Dica:</h1>`+ hint
 afterTh.innerHTML = wor
let liEl = document.querySelectorAll('.letter')

for(let i = 97; i <=122;i++){
let btn = document.createElement('button')





btn.textContent = String.fromCharCode(i)

btns.appendChild(btn)




btn.addEventListener('click',(e)=>{
const letter = btn.textContent


    let letterNorm = letter.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
let ien = document.querySelectorAll('button')

if(word.includes(letter)){
// if the letter element is equal the word elemen
word.split("").forEach((char,inde)=>{

        let charNorm = char.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

if(charNorm === letterNorm){
liEl[inde].textContent = letter

document.querySelector('.increDiv').src = `incredil/i1.png`;

let sound = new Audio('right.mp3');
sound.play()


  }
    const allFilled = [...liEl].every(li => li.textContent.trim() !== '_');


    if(allFilled){
        theMan.innerHTML = `
          <div class="Tal">
            <h1>VOCÊ GANHOU</h1>
            <br>
            <img  src="images/victory.gif" class="img-el"><br>
          <button class='img-el' onclick='toReload()'>Restart Game</button>

          </div>
        `;

        ien.forEach((xx,dx)=>{

xx.disabled = true
})

    }

})

}

else{

wrongGuess++

if(wrongGuess > maxGuess ){
let sound = new Audio('lost.mp3');
sound.play()
theMan.innerHTML = `
<div class = 'Tal'>

<h1>VOCÊ PERDEU</h1>
<br>

<img src="images/lost.gif" class="img-el"><br>
          <button class='img-el' onclick='toReload()'>Restart Game</button>

</div>
`
ien.forEach((xx,dx)=>{

xx.disabled = true
})

}
else{
let sound = new Audio('wrong.mp3');
sound.play()
  
document.querySelector('.img-el').src = `images/${wrongGuess}.svg`;
document.querySelector('.increDiv').src = `incredil/${wrongGuess}.png`;



}



}
btn.disabled = true




})



}


document.onkeydown = (e) =>{

let letter = e.key.toLowerCase()

    let btn = Array.from(btns.children).find(b => b.textContent === letter && !b.disabled);
        if (btn) btn.click();


}


console.log(word)

  }
 

hang()



function toReload(){


location.reload()

}