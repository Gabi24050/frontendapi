document.addEventListener("DOMContentLoaded", function(){
    const personaje = document.getElementById("personajes1")

    //Fetch que es para obtener los productos de API
    fetch('https://rickandmortyapi.com/api/character')
    .then(response=>response.json())
    .then (caracteristicas=> {
        console.log(caracteristicas)
        const personajes =caracteristicas.results;
        console.log(personajes)
       personajes.forEach(caracteristica => {
            const productCard = document.createElement('div')
            productCard.classList.add('product-card')
            productCard.innerHTML= `
            <div class="product-image">
                <img src="${caracteristica.image}"alt="">       
            </div>
                <h2 class="Nombre"> Nombre: ${caracteristica.name} </h2>
                <h2 class="Especie"> Especie: ${caracteristica.species} </h2>
                <h2 class="Estado"> Estado: ${caracteristica.status} </h2> 
                <h2 class="Tipo"> Tipo: ${caracteristica.type} </h2>
                <h2 class="Genero">Genero:  ${caracteristica.gender}</h2>
                     
            </div>`
             personaje.appendChild(productCard)

        });
    })
    .catch(error=> 
    {

    console.error ('Error', error) 
    personajes.innerHTML='Error: No estan disponibles los productos'
})
})