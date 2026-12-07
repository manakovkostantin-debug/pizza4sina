let src = "https://raw.githubusercontent.com/manakovkostantin-debug/pizza4sina/dev/db.json"
let pizza = document.getElementById("pizzas")
fetch(src)
    .then(async function(res){
        let data = await res.json();
        console.log(data);
        drawindex(data)
    })

function drawindex(pok) {
    pok.forEach(function (i){
        pizza.innerHTML += `
        <p>id: ${i.id}</p>
        <hr>
        <h1>${i.name}</h1>
        <img src="${i.photo_url}">
        <div class="stats">
            <p class="price"> ${i.balance}</p>
            <p class="desc">${i.description}</p>
        </div>
    `


        
    }
    )
}