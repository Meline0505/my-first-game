let dataImg=["https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-10/animals_hero_cheetah.jpg?h=d1cb525d&itok=x_BPJsTP",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2017-03/animals_hero_bee-eaters.jpg?h=31e23881&itok=o2zkcemk",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-11/animals_hero_Raggiana_bird_paradise.jpg?h=d1cb525d&itok=1ZlBeZfN",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2017-04/animals_hero_cichlid_03.jpg?h=4e7dc608&itok=N2oLOaHj",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-10/animals_hero_dhole.jpg?h=7092119a&itok=iFA6EcfP",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-11/animals_hero_dwarf_mongoose.jpg?h=d1cb525d&itok=yUcNVOva",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-11/animals_hero_giraffe_1_0.jpg?h=d1cb525d&itok=1IefXSVf",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2019-04/animals_guineapigs.jpg?h=d1cb525d&itok=ztcIW6Ut",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-10/animals_hero_harpy_eagle.jpg?h=d1cb525d&itok=8fzPWxmc",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-09/animals_hero_hedgehog.jpg?h=7ef36566&itok=gYNlPHsC",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2017-12/animals_hero_blue-iguana.jpg?h=6e0548bb&itok=t2MH6nTp",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2017-12/animals_hero_klipspringer.jpg?h=d1cb525d&itok=PF7zUN-t",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-11/Koi.jpg?h=d1cb525d&itok=DXN7SF6s",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-09/animals_hero_lions_0.jpg?h=d1cb525d&itok=V9ATiuPP",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-10/animals_hero_lord_howe.jpg?h=d1cb525d&itok=MgdfItmt",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-10/animals_hero_mantella.jpg?h=d1cb525d&itok=tQ7KvyDS",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2019-06/animals-pygmy-slow-loris.jpg?h=d1cb525d&itok=BH6A3ykw",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2021-03/animals_monarch_hero.jpg?h=60f9f39d&itok=Yq2HFgVc",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-09/animals_hero_siamang.jpg?h=d1cb525d&itok=u0Zi7pZU",
    "https://animals.sandiegozoo.org/sites/default/files/styles/view_thumbnail/public/2016-09/animals_hero_hyena_spotted.jpg?h=d1cb525d&itok=eYpIJLt5"]
   
    dataImg.sort((a,b)=>Math.random()-0.5)
let level=[]
let twoImg=[]
let twoId=[]

let btn=document.querySelectorAll(".level")
console.log(btn);
btn.forEach((item)=>{
    item.addEventListener("click",(e)=>{
        let n=e.target.id
        for(let i=0; i<n;i++)  {
            level.push(dataImg[i])
            level.push(dataImg[i])
        }
        level.sort((a,b)=>Math.random()-0.5)
        n=n*2
        document.getElementById("root").innerHTML=""
        for(let i=0; i<n;i++){
            let img=document.createElement("img")
            img.id="id"+i
            img.addEventListener("click",(nk)=>{
                nk.target.src=level[i]
                twoImg.push(level[i])
                twoId.push(nk.target.id)
            if(twoImg.length==2){
                if(twoImg[0]==twoImg[1]){
                    twoImg=[]
                    twoId=[]
                } else{
                    console.log(twoId)
setTimeout(() => {
    document.getElementById(twoId[0]).src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA_h7NZqf9nT5IA_rhGYbRuO93s06-rWrXGF8TRuySHg&s=10"
    document.getElementById(twoId[1]).src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA_h7NZqf9nT5IA_rhGYbRuO93s06-rWrXGF8TRuySHg&s=10"
    twoImg=[]
    twoId=[]
}, 500);
                }
                console.log(twoImg)
            }
            })
            img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA_h7NZqf9nT5IA_rhGYbRuO93s06-rWrXGF8TRuySHg&s=10"
            document.getElementById("root").append(img)
        }
    })
})




