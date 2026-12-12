const text = document.getElementById("bir");

text.textContent = "10-paragraph";

console.log(text.innerText);

const text2 = document.querySelector(".ikkinchi");

console.log(text2.textContent);

const text3 = document.querySelector("#uch");

console.log(text3.textContent);

const text4 = document.querySelector("h1");

console.log(text4.textContent);

const quti = document.querySelector(".box");

quti.innerHTML = "<button>Meni bos</button>";

const div = document.createElement("div");

div.textContent = "Salom quti";

document.body.append(div);

const text5 = document.querySelector("#tort");
quti.append(div, text, text2, text3, text4, text5);