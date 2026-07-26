// cell-manager.js
// Material Workspace Cell Manager


// -----------------------------
// Create Cell Data
// -----------------------------


function createCell(data={}){


return {


id:
data.id ||
"cell-"+Date.now(),


columnId:
data.columnId ||
"",


type:
data.type ||
"text",


value:
data.value ||
null


};


}





// -----------------------------
// Set Cell Value
// -----------------------------


function setCellValue(
cell,
value
){


if(!cell){

return;

}


cell.value=value;


}






// -----------------------------
// Get Cell Value
// -----------------------------


function getCellValue(
cell
){


if(!cell){

return null;

}


return cell.value;


}






// -----------------------------
// Image Cell
// -----------------------------


function createImageCell(
columnId,
imageHash=null
){


return createCell({

columnId,

type:"image",

value:imageHash

});


}






// -----------------------------
// Link Cell
// -----------------------------


function createLinkCell(
columnId,
url=""
){


return createCell({

columnId,

type:"link",

value:url

});


}






// -----------------------------
// Text Cell
// -----------------------------


function createTextCell(
columnId,
text=""
){


return createCell({

columnId,

type:"text",

value:text

});


}





// -----------------------------
// Find Cell
// -----------------------------


function findCell(
cells,
columnId
){


return cells.find(

c=>
c.columnId===columnId

);


}





module.exports={


createCell,

setCellValue,

getCellValue,

createImageCell,

createLinkCell,

createTextCell,

findCell


};