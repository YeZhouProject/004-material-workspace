// material-store.js
// Material data bridge between Figma nodes and objects



// -----------------------------
// Create Material Object
// -----------------------------


function createMaterial(data={}){


return {

id:
data.id || "m-"+Date.now(),

imageHash:
data.imageHash || null,

name:
data.name || "",

category:
data.category || "",

specification:
data.specification || "",

manufacturer:
data.manufacturer || "",

link:
data.link || "",

notes:
data.notes || ""

};


}





// -----------------------------
// Scan Figma Document
// -----------------------------


function loadFromFigma(){


let result=[];



let rows =
figma.currentPage.findAll(

node=>
node.name.startsWith(
"Material Row"
)

);



rows.forEach(row=>{


let id =
row.getPluginData(
"material-id"
);



if(!id)
return;



let material={
id:id
};



row.children.forEach(node=>{


if(node.type==="TEXT"){


let field =
node.getPluginData(
"material-field"
);



if(field){

material[field]=
node.characters;

}


}



});



result.push(
createMaterial(material)
);



});



return result;


}





// -----------------------------
// Search
// -----------------------------


function search(keyword=""){



let data =
loadFromFigma();



let key =
(keyword || "")
.toLowerCase();





// 空搜索返回全部

if(!key){


return data.map(
m=>m.name
);


}





return data

.filter(

m=>

m.name &&

m.name
.toLowerCase()
.includes(key)

)

.map(

m=>m.name

);



}





// -----------------------------
// Update
// -----------------------------


function updateMaterial(
id,
field,
value
){


let rows =
figma.currentPage.findAll(

node=>

node.name.startsWith(
"Material Row"
)

);



rows.forEach(row=>{


let materialId =
row.getPluginData(
"material-id"
);



if(
materialId!==id
){

return;

}




row.children.forEach(node=>{


if(
node.type==="TEXT"
&&
node.getPluginData(
"material-field"
)===field
){


node.characters=value;


}



});



});



}






module.exports={


createMaterial,

loadFromFigma,

search,

updateMaterial


};