// workspace.js
// Material Workspace Schema Definition


const WORKSPACE_TYPE =
"material-workspace";


const WORKSPACE_VERSION =
"1.0";




// 默认列结构

const defaultColumns=[


{
    id:"image",
    name:"Image",
    type:"image"
},


{
    id:"name",
    name:"Name",
    type:"text"
},


{
    id:"category",
    name:"Category",
    type:"text"
},


{
    id:"specification",
    name:"Specification",
    type:"text"
},


{
    id:"manufacturer",
    name:"Manufacturer",
    type:"text"
},


{
    id:"link",
    name:"Link",
    type:"link"
},


{
    id:"notes",
    name:"Notes",
    type:"text"
}


];






function createWorkspaceData(){


return {


type:
WORKSPACE_TYPE,


version:
WORKSPACE_VERSION,


columns:
defaultColumns,


created:
Date.now()


};


}






function isWorkspace(node){


return (

node.getPluginData("type")
===
WORKSPACE_TYPE

);


}







module.exports={


WORKSPACE_TYPE,

WORKSPACE_VERSION,

defaultColumns,

createWorkspaceData,

isWorkspace


};