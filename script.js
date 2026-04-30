const form = document.querySelector('#post-form');
const inputTitle = document.getElementById('input-title');
const inputConteudo = document.getElementById('input-conteudo');
const responsePostagem = document.getElementById('responsePostagem');
const btnGet = document.getElementById('btn-get');
const postList = document.getElementById('post-list');
const networkDetails = document.getElementById('network-details');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const pageIndicator = document.getElementById('page-indicator');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';
const itemsPerPage = 5;
let currentPage = 1;
let posts = [];

form.addEventListener('submit', async function(event) {
    event.preventDefault();
    const novaPostagem = {
        title: inputTitle.value,
        body: inputConteudo.value,
        userId: 1
    };

    console.log('Enviando POST:', novaPostagem);

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaPostagem)
    });

    const retornoAPI = await response.json();
    console.log('Resposta POST:', retornoAPI);

    responsePostagem.textContent = JSON.stringify(retornoAPI, null, 2);
    form.reset();
});

btnGet.addEventListener('click', async () => {
    networkDetails.textContent = 'Buscando posts...';

    const startTime = performance.now();
    const response = await fetch(API_URL);
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);

    if (!response.ok) {
        networkDetails.textContent = `Erro na requisição: ${response.status} ${response.statusText}`;
        return;
    }

    posts = await response.json();
    currentPage = 1;
    renderPosts();

    networkDetails.textContent = `GET ${API_URL}\nStatus: ${response.status} ${response.statusText}\nItens recebidos: ${posts.length}\nTempo: ${duration} ms`;
});

btnPrev.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage -= 1;
        renderPosts();
    }
});

btnNext.addEventListener('click', () => {
    const maxPage = Math.ceil(posts.length / itemsPerPage);
    if (currentPage < maxPage) {
        currentPage += 1;
        renderPosts();
    }
});

function renderPosts() {
    postList.innerHTML = '';
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pagePosts = posts.slice(startIndex, endIndex);

    pagePosts.forEach(post => {
        const item = document.createElement('li');
        item.innerHTML = `<strong>${post.id}. ${escapeHtml(post.title)}</strong><p>${escapeHtml(post.body)}</p>`;
        postList.appendChild(item);
    });

    const maxPage = Math.ceil(posts.length / itemsPerPage);
    pageIndicator.textContent = `Página ${currentPage} de ${maxPage}`;
    btnPrev.disabled = currentPage <= 1;
    btnNext.disabled = currentPage >= maxPage;
}

function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
