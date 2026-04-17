let product = document.getElementById("productItem");

async function loaditem() {
  try {
    let responce = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await responce.json();
    console.log(data);

    data.forEach((item) => {
      product.innerHTML += `
     <div class="card">
        <h1>UserId :${item.userId}</h1>
        <h2>Titel :${item.title}</h2>
        <h3>body :${item.body}</h3>
      </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
}
loaditem();
