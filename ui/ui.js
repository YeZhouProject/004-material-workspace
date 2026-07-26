// ui.js

function send(type,data={}){


parent.postMessage(

{

pluginMessage:{

type,

...data

}

},

"*"

);


}




// Create Table


document
.getElementById("create")
.onclick=()=>{


send(

"create",

{

material:{


name:
document.getElementById("name").value,


category:
document.getElementById("category").value,


manufacturer:
document.getElementById("manufacturer").value,


specification:
document.getElementById("specification").value,


notes:
document.getElementById("notes").value


}

}

);


};






// Add Row


document
.getElementById("add")
.onclick=()=>{


send(

"add-row",

{

material:{


name:"New Material",

category:"",

manufacturer:"",

specification:"",

notes:""

}

}

);


};






// Live Search


document
.getElementById("search")
.oninput=e=>{


send(

"search",

{

keyword:
e.target.value

}

);


};







// Receive Message


window.onmessage=e=>{


let msg =
e.data.pluginMessage;



if(!msg)
return;




// Search Result


if(
msg.type==="search-result"
){


let box =
document.getElementById("result");



box.innerHTML="";



msg.data.forEach(name=>{


let btn =
document.createElement("button");



btn.innerText=name;



btn.onclick=()=>{


send(

"bind-image",

{

name

}

);


};



box.appendChild(btn);



});



}






// Edit Area


if(
msg.type==="edit"
){


let box =
document.getElementById("edit");



box.innerHTML="";



let input =
document.createElement("input");



input.value =
msg.value;



let btn =
document.createElement("button");



btn.innerText="Save";



btn.onclick=()=>{


send(

"update",

{

material:
msg.material,

field:
msg.field,

value:
input.value

}

);


};



box.appendChild(input);

box.appendChild(btn);



}




};