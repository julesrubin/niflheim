function getOffset(el) {
    const rect = el.getBoundingClientRect();
    return {
      left: rect.left + window.scrollX,
      top: rect.top + window.scrollY
    };
}

let previousScroll = 0;
window.onscroll = function () {
    let currentScroll = window.pageYOffset || document.body.scrollTop;
    if (previousScroll < currentScroll && currentScroll > 100) {
        document.querySelector("header").classList.add("hidden");
    } else{
        let footer = document.querySelector("footer");
        let footerPosition = getOffset(footer).top;
        if (currentScroll < previousScroll && window.scrollY < footerPosition - 100) {
            document.querySelector("header").classList.remove("hidden");
        }
    }
    previousScroll = currentScroll;
};

class Header extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <div class="header__left">
            <div class="header__left__instagram">
                <a href="https://www.instagram.com/"><img src="https://media.discordapp.net/attachments/1070811999606407310/1070812057609453589/image.png" alt="instagram"></a>
            </div>
            <div class="header__left__pinterest">
                <a href="https://www.pinterest.fr/"><img src="https://media.discordapp.net/attachments/1070811999606407310/1070812024768057445/image.png" alt="pinterest"></a>
            </div>
        </div>
        <div class="header__center header__text">
            <a href="index.html">ABAD TRAVEL AGENCY</a>
        </div>
        <div class="header__right">
            <div class="header__right__trips header__text">
                <h2>
                    <a href="trips.html">Voyages</a>
                </h2>
            </div>
            <div class="hamburger__menu">
                <input id="menu__checkbox" type="checkbox">
                <label for="menu__checkbox" class="hamburger__icon">
                    <div class="line line0"></div>
                    <div class="line line1"></div>
                </label>
                <label for="menu__checkbox" class="menu__nav">
                    <div class="menu__nav__item">
                        <a href="index.html">Accueil</a>
                    </div>
                    <div class="menu__nav__item">
                        <a href="trips.html">Voyages</a>
                    </div>
                    <div class="menu__nav__item">
                        <a href="roadtrips.html">Road Trips</a>
                    </div>
                    <div class="menu__nav__item">
                        <a href="ameriquenord.html">Amérique du Nord</a>
                    </div>
                    <div class="menu__nav__item">
                        <a href="europe.html">Europe</a>
                    </div>
                </label>
            </div>
        </div>
      `;
    }
}

customElements.define('header-component', Header);

class Footer extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      <div class="footer__separation__line" id="footer__separation__line__0"></div>
      <div class="footer__content">
          <div class="footer__continent" id="footer__road__trips">
              <a href="road-trips.html" class="footer__link">
                  <h2 class="road__trips__title">Road Trips</h2>
              </a>
              <a href="road-trip-joshua-tree.html" class="footer__link">Joshua Tree</a>
              <a href="road-trip-ouestamericain.html" class="footer__link">Ouest-Americain</a>
          </div>
          <div class="footer__continent" id="footer__amerique__nord">
              <a href="amerique-nord.html" class="footer__link">
                  <h2 class="amerique__nord__title">Amérique du Nord</h2>
              </a>
              <a href="los-angeles.html" class="footer__link">Los Angeles</a>
              <a href="road-trip-ouestamericain.html" class="footer__link">Côte Ouest</a>
          </div>
          <div class="footer__continent" id="footer__europe">
              <a href="europe.html" class="footer__link">
                  <h2 class="europe__title">Europe</h2>
              </a>
              <a href="weekend-a-amsterdam.html" class="footer__link">Amsterdam</a>
              <a href="weekend-a-paris.html" class="footer__link">Paris</a>

          </div>
        </div>
        <div class="footer__separation__line" id="footer__separation__line__1"></div>
        <div class="footer__credit">
            <p>© 2023 - Lucie/Jules</p>
        </div>
        <div class="footer__socials">
            <div class="footer__socials__instagram">
                <a href="https://www.instagram.com/"><img src="https://media.discordapp.net/attachments/1070811999606407310/1070812057609453589/image.png" alt="instagram"></a>
            </div>
            <div class="footer__socials__pinterest">
                <a href="https://www.pinterest.fr/"><img src="https://media.discordapp.net/attachments/1070811999606407310/1070812024768057445/image.png" alt="pinterest"></a>
            </div>
        </div>
      `;
    }
}

customElements.define('footer-component', Footer);

class Polaroid extends HTMLElement {
    connectedCallback() {
        this.image = this.getAttribute('image');
        this.title = this.getAttribute('title');
        this.description = {
            continent: this.getAttribute('continent'),
            duration: this.getAttribute('duration'),
            budget: this.getAttribute('budget'),
            who: this.getAttribute('who')
        }
        // Take the `title` property, convert it to a URL-friendly format, and store the resulting string in the `link` property
        // forme de la string = nom-du-voyage.html (pas d'accent, pas d'espace, pas de caractères spéciaux)
        this.link = this.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w ]+/g,'').replace(/ +/g,'-') + '.html';
        this.innerHTML = `
            <div class="trips__polaroid">
                <div class="trips__polaroid__image">
                    <a href="${this.link}">
                        <img src="${this.image}" alt="${this.title}">
                    </a>
                </div>
                <div class="trips__polaroid__text">
                    <a href="${this.link}">
                        <h2 class="trips__polaroid__title">${this.title}</h2>
                    </a>
                    <p id="trips__polaroid__continent">${this.description.continent}</p>
                    <p id="trips__polaroid__description">
                        ${this.description.duration}<br>
                        ${this.description.budget}€<br>
                        ${this.description.who}
                    </p>
                </div>
            </div>
        `;
    }
}

customElements.define('polaroid-component', Polaroid);

async function get_trips_data() {
    return new Promise((resolve, reject) => {
        let req = new XMLHttpRequest();
        req.open("GET", "https://api.jsonbin.io/v3/b/63e8db70c0e7653a057553ed/latest", true);
        req.setRequestHeader("X-Master-Key", "$2b$10$2zNqvPSZGGXMQ/NvnfpVz.PSXT1zs.FlwwfyAiC/M7ptoxLXu0LD2");
        req.send();
        req.onreadystatechange = () => {
            if (req.readyState === XMLHttpRequest.DONE) {
                if (req.status === 200) {
                    resolve(JSON.parse(req.responseText).record.trips);
                } else {
                    reject(req.statusText);
                }
            }
        };
    });
}

async function create_trips_polaroids() {
    let trips_data = await get_trips_data();
    const trips = document.getElementById('trips__polaroids');
    trips_data.forEach(trip => {
        const polaroid = document.createElement('polaroid-component');
        polaroid.setAttribute('image', trip.image || 'assets/images/test.jpg');
        polaroid.setAttribute('title', trip.name || 'title');
        polaroid.setAttribute('continent', trip.description.continent || 'continent');
        polaroid.setAttribute('duration', trip.description.duration || 'duration');
        polaroid.setAttribute('budget', trip.description.budget || 'budget');
        polaroid.setAttribute('who', trip.description.who || 'who');
        trips.appendChild(polaroid);
    });
}

/*add the polaroids inside the trips div*/
window.onload = function () {
    create_trips_polaroids();
}

