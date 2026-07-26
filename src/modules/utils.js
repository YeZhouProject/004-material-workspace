async function loadFont(){

    await figma.loadFontAsync({

        family:"Inter",

        style:"Regular"

    });

}



function createId(){

    return "m-" + Date.now();

}



module.exports={

    loadFont,

    createId

};