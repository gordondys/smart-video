// =========================================
// SMART VIDEO CMS v1.0
// Slug Generator
// =========================================


export function generateSlug(
    length = 8
) {


    const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";


    let slug = "";


    for(
        let i = 0;
        i < length;
        i++
    ){

        slug += chars.charAt(
            Math.floor(
                Math.random() * chars.length
            )
        );

    }


    return slug;


}