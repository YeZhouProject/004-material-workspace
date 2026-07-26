// image-manager.js
// Material Workspace Image Binding Core


let selectedImageHash = null;



const {
    loadFromFigma
} = require("./material-store.js");





// -----------------------------
// Get Image Hash
// -----------------------------


function getImageHash(node){


    if("fills" in node){


        for(
            let fill of node.fills
        ){


            if(
                fill.type==="IMAGE"
                &&
                fill.imageHash
            ){

                return fill.imageHash;

            }

        }

    }



    if("children" in node){


        for(
            let child of node.children
        ){


            let hash =
            getImageHash(child);



            if(hash){

                return hash;

            }


        }

    }



    return null;


}





// -----------------------------
// Check Selected Image
// -----------------------------


function checkSelectedImage(){


    selectedImageHash=null;



    let selection =
    figma.currentPage.selection;



    if(selection.length){


        let hash =
        getImageHash(
            selection[0]
        );



        if(hash){


            selectedImageHash =
            hash;



            figma.ui.postMessage({

                type:"image-ready"

            });



            return;


        }


    }



    figma.ui.postMessage({

        type:"image-empty"

    });



}





// -----------------------------
// Find Image Node
// -----------------------------


function findImageNode(row){


    if(!row.children)
        return null;



    return row.children.find(

        node=>

        node.name==="Image"

    );


}







// -----------------------------
// Bind Image
// -----------------------------


function bindImage(name){



    if(!selectedImageHash){


        figma.notify(
            "Please select image first"
        );


        return false;


    }





    let rows =
    figma.currentPage.findAll(

        node=>

        node.name.startsWith(
            "Material Row"
        )

    );






    let targetRow = null;




    for(
        let row of rows
    ){



        let texts =
        row.findAll(

            node=>

            node.type==="TEXT"

        );



        let nameNode =
        texts.find(

            node=>

            node.getPluginData(
                "material-field"
            )
            ===
            "name"

        );



        if(
            nameNode
            &&
            nameNode.characters===name
        ){

            targetRow=row;

            break;

        }


    }







    if(!targetRow){


        figma.notify(
            "Material not found"
        );


        return false;


    }






    let imageNode =
    findImageNode(
        targetRow
    );




    if(imageNode){



        imageNode.fills=[

            {

                type:"IMAGE",

                scaleMode:"FILL",

                imageHash:
                selectedImageHash

            }

        ];


    }





    figma.notify(

        "Bound "+name

    );



    return true;



}







function getSelectedImage(){


    return selectedImageHash;


}






module.exports={


    getImageHash,

    checkSelectedImage,

    bindImage,

    getSelectedImage


};