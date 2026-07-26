// plugin.js
// Material Workspace Plugin Core


const tableManager =
require("./modules/table-manager.js");

const materialStore =
require("./modules/material-store.js");

const imageManager =
require("./modules/image-manager.js");

const syncManager =
require("./modules/sync-manager.js");




// -----------------------------
// UI
// -----------------------------


figma.showUI(
    __html__,
    {
        width:420,
        height:620
    }
);


syncManager.watchDocument();

// -----------------------------
// Start Listeners
// -----------------------------


syncManager.watchDocument();



figma.on(
    "selectionchange",
    ()=>{

        imageManager.checkSelectedImage();

    }
);




// -----------------------------
// Message Handler
// -----------------------------


figma.ui.onmessage =
async(msg)=>{


    if(
        !msg ||
        !msg.type
    ){

        return;

    }



    try{


        switch(msg.type){



            case "create":

                figma.notify("CREATE MESSAGE RECEIVED");

                await createMaterial(
                    msg.material
                );

                break;





            case "add-row":


                tableManager.addRow(
                    msg.material ||
                    {
                        name:"New Material",
                        category:"",
                        specification:"",
                        manufacturer:"",
                        notes:""
                    }
                );


                break;





            case "bind-image":


                imageManager.bindImage(
                    msg.name
                );


                break;





            case "search":


                let result =
                materialStore.search(
                    msg.keyword || ""
                );



                figma.ui.postMessage({

                    type:"search-result",

                    data:result

                });


                break;





            case "update":


                materialStore.updateMaterial(

                    msg.material,

                    msg.field,

                    msg.value

                );


                break;



        }



    }
    catch(error){


        console.error(error);



        figma.ui.postMessage({

            type:"error",

            message:error.message

        });


    }



};




// -----------------------------
// Create Material Table
// -----------------------------


async function createMaterial(data){

    figma.notify("CREATE FUNCTION RUN");

    if(!data){

        return;

    }




    // 保留昨天稳定路径
    // 直接创建 Figma Table


    await tableManager.createTable(

        {

            id:
            "m-"+Date.now(),


            imageHash:null,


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

        }

    );



    figma.notify(
        "Material Table Created"
    );



    figma.ui.postMessage({

        type:"created",

        data

    });



}





// -----------------------------
// Close
// -----------------------------


figma.on(
    "close",
    ()=>{

        console.log(
            "Material Workspace closed"
        );

    }
);