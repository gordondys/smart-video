// =========================================
// SMART VIDEO CMS v1.0
// Cloudflare Worker Entry
// =========================================


import {
    router
} from "./src/router";



export default {


    async fetch(
        request,
        env,
        ctx
    ) {


        return router(
            request,
            env
        );


    }


};