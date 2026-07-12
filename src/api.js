// =========================================
// SMART VIDEO CMS v1.0
// Generate API
// =========================================


import {
    generateSlug
} from "./generator";


import {
    createVideo
} from "./database";



export async function generate(
    request,
    env
){


    const body =
    await request.json();



    const video =
    body.video?.trim();



    const ads =
    body.ads?.trim();



    if(
        !video ||
        !ads
    ){


        return Response.json(

            {

                success:false,

                message:
                "Video URL dan Ads URL wajib diisi."

            },

            {
                status:400
            }

        );


    }




    const slug =
    generateSlug();




    await createVideo(

        env.DB,

        slug,

        video,

        ads

    );





    return Response.json({

        success:true,

        slug,

        url:
        `https://slicqdrive.fun/${slug}.mp4`

    });



}