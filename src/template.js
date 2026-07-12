// =========================================
// SMART VIDEO CMS v1.0
// Template Renderer
// =========================================



export function renderDashboard(){


    return new Response(

`

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width,initial-scale=1">

<title>
Smart Video Dashboard
</title>

</head>


<body>


<h1>
Smart Video Dashboard
</h1>


<input
id="video"
placeholder="Video URL">


<br><br>


<input
id="ads"
placeholder="Ads URL">


<br><br>


<button id="generate">
Generate
</button>



<div id="result"></div>



<script src="/dashboard.js"></script>



</body>


</html>

`,

{

headers:{

"Content-Type":
"text/html;charset=UTF-8"

}

}

);


}





export function renderPlayer(
    video
){


return new Response(

`

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<meta name="viewport"
content="width=device-width,initial-scale=1">


<title>
Live Now!
</title>


</head>


<body>



<video
controls
playsinline
width="100%">


<source

src="${video.video_url}"

type="video/mp4">


</video>



<script>


window.SMART_VIDEO = {


video:
"${video.video_url}",


ads:
"${video.ads_url}"


};



</script>



</body>


</html>


`,

{

headers:{

"Content-Type":
"text/html;charset=UTF-8"

}

}

);


}