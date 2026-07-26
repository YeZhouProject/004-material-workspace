// table-manager.js
// Material Workspace Table Generator


const {
    loadFont
} = require("./utils.js");



let table = null;

let rows = [];

let currentY = 70;



// -----------------------------
// Create Text
// -----------------------------


function createText(
    value,
    x,
    y,
    parent
){


    let t =
    figma.createText();



    t.fontName =
    {
        family:"Inter",
        style:"Regular"
    };



    t.fontSize = 14;



    t.characters =
    value || "";



    t.x = x;

    t.y = y;



    parent.appendChild(t);



    return t;


}





// -----------------------------
// Create Image Box
// -----------------------------


function createImage(
    material,
    parent
){


    let r =
    figma.createRectangle();



    r.name =
    "Image";



    r.resize(
        80,
        50
    );



    r.x = 10;

    r.y = 15;



    if(material.imageHash){


        r.fills =
        [
            {
                type:"IMAGE",
                scaleMode:"FILL",
                imageHash:
                material.imageHash
            }
        ];


    }
    else{


        r.fills =
        [
            {
                type:"SOLID",
                color:
                {
                    r:.85,
                    g:.85,
                    b:.85
                }
            }
        ];


    }



    parent.appendChild(r);



    return r;


}





// -----------------------------
// Create Row
// -----------------------------


function createRow(
    material,
    index
){



    let row =
    figma.createFrame();



    row.name =
    "Material Row " + index;



    row.resize(
        900,
        80
    );



    row.x = 0;



    row.y =
    currentY;



    row.setPluginData(
        "material-id",
        material.id
    );



    createImage(
        material,
        row
    );




    let fields =
    [

        material.name,

        material.category,

        material.specification,

        material.manufacturer,

        material.link || "",

        material.notes

    ];



    let keys =
    [

        "name",

        "category",

        "specification",

        "manufacturer",

        "link",

        "notes"

    ];





    fields.forEach(
        (value,index)=>{


            let t =
            createText(
                value,
                120 + index * 130,
                30,
                row
            );



            t.setPluginData(
                "material-field",
                keys[index]
            );


        }
    );





    table.appendChild(row);



    rows.push(row);



    currentY += 80;



    table.resize(
        900,
        currentY + 50
    );


}





// -----------------------------
// Create Table
// -----------------------------


async function createTable(
    material
){


    await loadFont();



    table =
    figma.createFrame();



    table.name =
    "Material Workspace";



    table.resize(
        900,
        300
    );



    table.x = 100;

    table.y = 100;



    table.fills =
    [
        {
            type:"SOLID",
            color:
            {
                r:1,
                g:1,
                b:1
            }
        }
    ];





    let headers =
    [

        "Image",

        "Name",

        "Category",

        "Specification",

        "Manufacturer",

        "Link",

        "Notes"

    ];




    headers.forEach(
        (value,index)=>{


            createText(
                value,
                20 + index * 130,
                20,
                table
            );


        }
    );




    rows = [];

    currentY = 70;



    createRow(
        material,
        0
    );




    figma.currentPage.appendChild(
        table
    );



    figma.viewport.scrollAndZoomIntoView(
        [table]
    );



    return table;


}





// -----------------------------
// Add Row
// -----------------------------


function addRow(
    data={}
){



    if(!table){


        figma.notify(
            "Create table first"
        );


        return;


    }





    let material =

    {

        id:
        "m-" + Date.now(),


        imageHash:null,


        name:
        data.name ||
        "New Material",


        category:
        data.category ||
        "",


        specification:
        data.specification ||
        "",


        manufacturer:
        data.manufacturer ||
        "",


        link:
        data.link ||
        "",


        notes:
        data.notes ||
        ""


    };





    createRow(
        material,
        rows.length
    );


}





module.exports = {


    createTable,


    addRow,


    createRow


};