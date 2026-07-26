// sync-manager.js
// Figma Text Change Synchronization Core


const {
    updateMaterial
} = require("./material-store.js");





// -----------------------------
// Sync Text Change
// -----------------------------


function syncText(change){


    let node =
        change.node;



    if(
        !node
        ||
        node.type!=="TEXT"
    ){

        return;

    }




    let field =
        node.getPluginData(
            "material-field"
        );



    if(!field){

        return;

    }




    let row =
        node.parent;



    if(!row){

        return;

    }





    let materialId =
        row.getPluginData(
            "material-id"
        );



    if(!materialId){

        return;

    }





    updateMaterial(

        materialId,

        field,

        node.characters

    );



}





// -----------------------------
// Watch Document
// -----------------------------


function watchDocument(){



    figma.on(

        "documentchange",

        event=>{


            for(
                let change of event.documentChanges
            ){


                try{


                    syncText(change);


                }
                catch(e){


                    console.log(e);


                }


            }


        }


    );


}





module.exports={


    syncText,

    watchDocument


};