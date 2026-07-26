// column-manager.js
// Workspace Column Definition Manager


const {
defaultColumns
} = require("../models/workspace.js");




// -----------------------------
// Get Columns
// -----------------------------


function getColumns(workspace){


if(
workspace
&&
workspace.columns
){

return workspace.columns;

}


return [
...defaultColumns
];


}





// -----------------------------
// Add Column
// -----------------------------


function addColumn(
workspace,
data={}
){


let column={


id:
data.id ||
"col-"+Date.now(),


name:
data.name ||
"New Column",


type:
data.type ||
"text"


};



workspace.columns.push(
column
);



return column;


}






// -----------------------------
// Delete Column
// -----------------------------


function deleteColumn(
workspace,
columnId
){


workspace.columns =
workspace.columns.filter(

c=>
c.id!==columnId

);


}






// -----------------------------
// Update Column
// -----------------------------


function updateColumn(
workspace,
columnId,
field,
value
){


let column =
workspace.columns.find(

c=>
c.id===columnId

);



if(column){

column[field]=value;

}


}





// -----------------------------
// Validate Type
// -----------------------------


function checkType(type){


return [

"text",

"image",

"link"

]
.includes(type);


}





module.exports={


getColumns,

addColumn,

deleteColumn,

updateColumn,

checkType


};