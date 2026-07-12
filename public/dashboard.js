// =========================================
// SMART VIDEO CMS v1.0
// Dashboard Script
// =========================================


const videoInput =
document.getElementById("video");


const adsInput =
document.getElementById("ads");


const generateBtn =
document.getElementById("generate");


const resultBox =
document.getElementById("result");




generateBtn.addEventListener(
    "click",
    async () => {


        const video =
        videoInput.value.trim();


        const ads =
        adsInput.value.trim();



        if(
            !video ||
            !ads
        ){

            alert(
                "Video URL dan Ads URL wajib diisi."
            );

            return;

        }




        generateBtn.disabled = true;

        generateBtn.innerText =
        "Generating...";




        try {


            const response =
            await fetch(
                "/api/generate",
                {

                    method:"POST",

                    headers:{

                        "Content-Type":
                        "application/json"

                    },


                    body:JSON.stringify({

                        video,

                        ads

                    })


                }
            );





            const data =
            await response.json();





            if(!data.success){


                throw new Error(
                    data.message
                );


            }




            resultBox.innerHTML = `

                <p>
                Smart Video URL:
                </p>

                <input

                value="${data.url}"

                readonly

                style="
                width:100%;
                padding:10px;
                "

                >

            `;



        }
        catch(error){


            alert(
                error.message ||
                "Generate gagal."
            );


        }




        generateBtn.disabled = false;

        generateBtn.innerText =
        "Generate";


    }
);