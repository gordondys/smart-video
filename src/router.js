// =========================================
// SMART VIDEO CMS v1.0
// Router
// =========================================


import {
    generate
} from "./api";


import {
    getVideo
} from "./database";


import {
    renderDashboard,
    renderPlayer
} from "./template";





export async function router(
    request,
    env
){


    const url =
    new URL(request.url);



    const path =
    url.pathname;





    // Dashboard

    if(
        path === "/"
    ){

        return renderDashboard();


    }






    // Generate Smart Video

    if(

        request.method === "POST" &&

        path === "/api/generate"

    ){


        return generate(
            request,
            env
        );


    }






    // Smart Video URL

    if(
        path.endsWith(".mp4")
    ){


        const slug =
        path
        .replace("/","")
        .replace(".mp4","");



        const video =
        await getVideo(

            env.DB,

            slug

        );



        if(!video){


            return new Response(

                "Video Not Found",

                {
                    status:404
                }

            );


        }




        return renderPlayer(
            video
        );


    }






    return new Response(

        "404 Not Found",

        {
            status:404
        }

    );


}