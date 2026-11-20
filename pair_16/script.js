let news = [
    {
        category: "JS",
        title: "JS оживляє сторінку",
        description: "DOM допомагає управляти елементами",
        date: '12.11.2026'
    },
    {
        category: "Design",
        title: "Дизайн важлививий",
        description: "Чому картки важливі для нас?",
        date: '20.11.2026'
    },

]
let newsList = document.querySelector('#news-list');
let newsList = document.querySelector('#news-count');

function addNews(){
    newsList.innerHTML = '';
    for(let item of items){
        let card = document.createElement('article');
        card.classList.add('news-card');

        let tag = document.createElement("span");
        tag.classList.add("tag");
        tag.textContent = item.category;

        let title = document.createElement("h2");
        title.textContent = item.title;

        let description = document.createElement("p");
        description.textContent = item.description;

        let date = document.createElement("small");
        date.textContent = item.date;

        card.append(tag, title, description, date);
        newsList.append(card);
    }
    newsCount.textContent = items.length
    let allButton = document.querySelector("#show-all");
    let jsButton = document.querySelector("#show-js");
    let desgnButton = document.querySelector("#show-desgn");


    allButton.addEventListener("click", function () {
        renderNews(news)
    });

    jsButton.addEventListener("click", function (){
        let jsNews = news.filter(function(item){
            return item.category === "JS";
        });
        addNews(jsNews);
    })
    designButton.addEventListener("click", function () {
        let jsNews = news.filter(function(item) {
            return item.category === "Design"
        })
        addNews(designNews);
    })





