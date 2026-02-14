const formEl = document.querySelector('form');
const inputboxEl = document.querySelector('.inputbox');
const heroEl = document.getElementById('hero');
const container = document.querySelector('.container');
const showMorebtn = document.querySelector('.showmore');
const loader = document.getElementById('loader');
const backToTop = document.getElementById('backToTop');
const toast = document.getElementById('toast');

const apikey = "MtOqyXxSHYmtaO01r4pb2eZ6j-Xg2wCJaXrlIFQd6PE";
let inputvalue = "";
let page = 1;

function showToast(message) {
    toast.textContent = message;
    toast.className = "toast show";
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}


async function SearchImage() {   
    inputvalue = inputboxEl.value.trim();
    
    if(inputvalue === "") {
        showToast("Please enter what you want to search!");
        return;
    }


    heroEl.style.display = "none"; 
    loader.style.display = "block";
    showMorebtn.style.display = "none";

    loader.style.display = "block";
    showMorebtn.style.display = "none";
    
    if (page === 1) {
        container.innerHTML = "";
    }

    const api = `https://api.unsplash.com/search/photos/?query=${inputvalue}&page=${page}&client_id=${apikey}`;
    
    try {
        const response = await fetch(api);
        const data = await response.json();
        const results = data.results;

        if (results.length === 0) {
            loader.style.display = "none";
            heroEl.style.display = "block";
            showToast("No images found for your search.");
            return;
        }

        results.map(result => {
            const imageWrapper = document.createElement('div');
            imageWrapper.className = 'image-container fade-in';

            const image = document.createElement('img');
            image.src = result.urls.regular;
            image.alt = result.alt_description || "Photo";

            const overlay = document.createElement('div');
            overlay.className = 'overlay';
            overlay.innerHTML = `
                <span>By ${result.user.name}</span>
                <a href="${result.links.download}" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 
                2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354
                8.146a.5.5 0 1 0-.708.708l3 3z"/>
                </svg>
                </a>
            `;

            imageWrapper.appendChild(image);
            imageWrapper.appendChild(overlay);
            container.appendChild(imageWrapper);
        });

        loader.style.display = "none";
        showMorebtn.style.display = "block";

    } catch (error) {
        loader.style.display = "none";
        showToast("Network error. Please try again later.");
    }
}

formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    page = 1;
    SearchImage();
});

showMorebtn.addEventListener('click', () => {
    page++;
    SearchImage();
});

window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
};

backToTop.addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
});