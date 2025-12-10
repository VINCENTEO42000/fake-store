
// FETCH est une fonction qui va aller à l'adresse de l'api
// then : quand il obtient une réponse il le transforme en json c'est un format
// then : QUAND A LA REPONSE TU LA CONSOLE LOG

// MAINTENANT FOR EACH CHERCHER LE TABLEAU QUI s'apelle data attention DATA ne fonctionne que dans les guillements
// sinon créer une fonction pour travailler or de fetch



/*
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => console.log(data)
// data n'existe que ici
// appeler afficher produits

);
*/

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {

        //appeler afficher produits
        afficherProduits(data)

        console.log(data)

    })



// fonction ?
//role : afficher dans la page web les cartes des produits
//paramètre : des produites -> tableau d'objets
// return : rien car elle affiche

// ici notre tableau il s'appelle tableau de produits

function afficherProduits(tableauDeProduits) {

    //afficher touts les titres des produits
    //prendre les produits 1 par 1 -> for each

    tableauDeProduits.forEach(produit => {
        //ICI ON VEUT RECUPERER LE TITRE DU PRODUIT ICI Cest title, c'est pourquoi produit.title



        let categorie = produit.category
        console.log(produit.category)

        let description = produit.description
        console.log(produit.description)

        let image = produit.image
        console.log(produit.image)


        let prix = produit.price
        console.log(produit.price)

        let avis1 = produit.rating.count
        console.log(produit.rating.count)

        let avis2 = produit.rating.rate
        console.log(produit.rating.rate)

        let titre = produit.title
        console.log(produit.title) //on est aller chercher le titre et pour pas le perdre aller creer une variable voir au dessus (c'est fiare une petite boite)




        document.getElementById("section1").innerHTML +=

            `
        <div class="card flex space-between align-center">



        <img src="${image}" class= "w-20" >


        <div class= w-50>

        <h2 class="mb-10"> ${categorie} </h2> 
        <p class="mb-10"> ${titre} </p>                     
        <p class="mb-10 goldy-adem margin-bottom-10"> <i class="ph-fill ph-star"></i>  ${avis2}</p>
        <p class="mb-10"> <i class="ph-fill ph-users"></i>  ${avis1}</p>
        
        </div>  


        <p class="mb-10 btn W-20"> ${prix} €</p>



            </div>   
            
            
            `



    });

}


