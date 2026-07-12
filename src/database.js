// =========================================
// SMART VIDEO CMS v1.0
// Database Helper
// =========================================



export async function createVideo(
    db,
    slug,
    videoUrl,
    adsUrl
){


    await db.prepare(`

        INSERT INTO videos

        (
            slug,
            video_url,
            ads_url
        )

        VALUES
        (?, ?, ?)

    `)
    .bind(
        slug,
        videoUrl,
        adsUrl
    )
    .run();


}





export async function getVideo(
    db,
    slug
){


    return await db.prepare(`

        SELECT *

        FROM videos

        WHERE slug = ?

        LIMIT 1

    `)
    .bind(slug)
    .first();


}