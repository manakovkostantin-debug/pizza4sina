let src = "https://raw.githubusercontent.com/manakovkostantin-debug/pizza4sina/main/db.json"
let pizza = document.getElementById("pizzas")
let k = [];
fetch(src)
    .then(async function(res){
        let data = await res.json();

        drawindex(data);
        drawi(data);
    })
function drawi(pok) {

    for(let i = 0; i < k.length; i++){

        console.log(k[i]);
    }

}
function drawindex(pok) {
    pok.forEach(function (i){
        pizza.innerHTML += `
       
        <hr>
        <h1>${i.name}</h1>
        <img src="${i.photo_url}">
        <div class="stats">
         <p hidden id="lk">id: ${i.id}</p>
            <p class="price"> ${i.balance}</p>
            <p class="desc">${i.description}</p>
            <button class="buy" onclick="smth(this)">buy</button>
        </div>
    `



    }
    )
}
function smth(gg){
    let y = $(gg).closest(".stats");
let id = y.find("#lk").text();
k.push(id);



}