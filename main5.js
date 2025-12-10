let cards = document.createElement('div');
cards.setAttribute('id', 'myCards');

console.log(cards);

let div1 = document.createElement('div');
div1.setAttribute('class', 'card1');
cards.appendChild(div1);
let h2 = document.createElement('h2');
h2.textContent = 'Hello World';
div1.appendChild(h2);
let p =  document.createElement('p');
p.textContent = 'This is my first card';
div1.appendChild(p);
let img = document.createElement('img');
img.setAttribute('src', 'https://images.pexels.com/photos/34890781/pexels-photo-34890781.jpeg');
div1.appendChild(img);



let div2 = document.createElement('div');
div2.setAttribute('class', 'card2');
cards.appendChild(div2);
let h2_2 = document.createElement('h2');
h2_2.textContent = 'Hello Ehab';
div2.appendChild(h2_2);
let p_2 =  document.createElement('p');
p_2.textContent = 'This is my second card';
div2.appendChild(p_2);
let img_2 = document.createElement('img');
img_2.setAttribute('src', 'https://images.pexels.com/photos/34472207/pexels-photo-34472207.jpeg');
div2.appendChild(img_2);


let div3 = document.createElement('div');
div3.setAttribute('class', 'card3');
cards.appendChild(div3);
let h2_3 = document.createElement('h2');
h2_3.textContent = 'Hello JavaScript';
div3.appendChild(h2_3);
let p_3 =  document.createElement('p');
p_3.textContent = 'This is my third card';
div3.appendChild(p_3);
let img_3 = document.createElement('img');
img_3.setAttribute('src', 'https://images.pexels.com/photos/33715559/pexels-photo-33715559.jpeg');
div3.appendChild(img_3);


document.body.appendChild(cards);

let myCodes = document.getElementById('myCards');
console.log(myCodes);

for (const card of myCodes.children) 
{
    console.log(card);
}

let allCards = document.querySelectorAll("#myCards");
allCards[0].style.backgroundColor = "yellow";

// End of code