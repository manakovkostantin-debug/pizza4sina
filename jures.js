let src = "https://raw.githubusercontent.com/manakovkostantin-debug/pizza4sina/dev/db.json"
fetch(src)
    .then(async function(res){
        let data = await res.json();
        console.log(data);

    })
