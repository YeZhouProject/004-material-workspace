const esbuild = require("esbuild");
const fs = require("fs");


// read ui files

let html =
fs.readFileSync(
    "ui/ui.html",
    "utf8"
);


let css =
fs.readFileSync(
    "ui/ui.css",
    "utf8"
);


let js =
fs.readFileSync(
    "ui/ui.js",
    "utf8"
);



// inject css

html =
html.replace(
    '<link rel="stylesheet" href="ui.css">',
    `
<style>
${css}
</style>
`
);



// inject js

html =
html.replace(
    '<script src="ui.js"></script>',
    `
<script>
${js}
</script>
`
);



esbuild.build({

    entryPoints:[
        "src/plugin.js"
    ],

    bundle:true,

    outfile:
        "dist/code.js",

    format:
        "iife",

    platform:
        "browser",

    define:{

        "__html__":
        JSON.stringify(html)

    }


})
.then(()=>{


    console.log(
        "Build complete"
    );


})
.catch(error=>{


    console.error(error);

    process.exit(1);


});