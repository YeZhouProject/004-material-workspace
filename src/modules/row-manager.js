// row-manager.js
// Material Workspace Row Lifecycle Manager


const {
createMaterial
}
=
require("./material-store.js");



const {
createId
}
=
require("./utils.js");




// -----------------------------
// Create Row ID
// -----------------------------


function createRowId(){

return (
"m-" +
Date.now()
);

}






// -----------------------------
// Create Row
// -----------------------------


function createRowData(data={}){


return {


id:
createRowId(),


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
// Delete Row Node
// -----------------------------


function deleteRow(row){


if(
!row
){

return;

}



row.remove();


}






// -----------------------------
// Duplicate Row
// -----------------------------


function duplicateRow(row){


if(
!row
){

return null;

}




let data={};



row.children.forEach(node=>{


if(
node.type==="TEXT"
){


let field =
node.getPluginData(
"material-field"
);


if(field){

data[field]=
node.characters;

}


}


});





let newData =
createRowData(data);





return newData;


}






// -----------------------------
// Find Row Material ID
// -----------------------------


function getRowId(row){


return row.getPluginData(
"material-id"
);


}






module.exports={


createRowData,

deleteRow,

duplicateRow,

getRowId


};