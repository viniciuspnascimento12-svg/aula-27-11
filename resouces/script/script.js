
async function loadData () {
    const RESPONSE = await fetch("https://api.tvmaze.com/shows");

    return await RESPONSE.json();
}

let dados = await loadData()

console.log(dados)
let body = document.querySelector("body")
dados.forEach(element => {
    body.innerHTML +=
    `
    <div class = "container">
    <h1>${element.name}</h1>
    <img src= ${element.image.medium}>
    <h2>${element.status}</h2>
    <h3>${element.genres}</h3>
    <h3>${element.language}</h3>
    </div>
    `
});