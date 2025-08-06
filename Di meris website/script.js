// === Smooth Scroll for Navigation and CTA ===
document.querySelectorAll('.main-nav a, .cta-btn').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      // Close mobile nav
      document.querySelector('.main-nav ul').classList.remove('active');
    }
  });
});

// === Mobile Navigation Toggle ===
const navToggle = document.querySelector('.nav-toggle');
const navUl = document.querySelector('.main-nav ul');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navUl.classList.toggle('active');
  });
}

// === Menu Data (Updated Pizza Section) ===
const menuData = {
    pizza: [
      {
      name: 'Margherita',
      ingredients: 'sos roșii, mozzarella, busuioc',
      price32: '35 Lei',
      price40: '55 Lei',
      img: 'pizza/pizza-margherita.jpg', // Margherita
    },
    {
      name: 'Prosciutto e Funghi',
      ingredients: 'sos roșii, mozzarella, șuncă, ciuperci',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza prosciutto-e-funghi.jpg', // ham & mushrooms
    },
    {
      name: 'Quattro Stagioni',
      ingredients: 'sos roșii, șuncă, salami, ciuperci, măsline',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-quattro-stagioni.jpg', // mixed toppings
    },
    {
      name: 'Salami e Ricotta',
      ingredients: 'sos roșii, salami, ricotta, parmezan, mozzarella',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-quattro-formaggi.jpg', // salami & cheese (using quattro formaggi as closest)
    },
    {
      name: 'Salami',
      ingredients: 'sos roșii, salami, mozzarella, gorgonzola, coara, parmezan',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-diavola.jpg', // salami & cheese (using diavola as closest)
    },
    {
      name: 'Diavola',
      ingredients: 'sos roșii, salami, mozzarella',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-diavola.jpg', // spicy salami
    },
    {
      name: 'Salsiccia Picante',
      ingredients: 'sos alb, mozzarella, cârnați Pleșcoi, bacon, dulceață de ardei, parmezan',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/salsiccia-picante.jpg', // sausage & bacon
    },
    {
      name: 'Carnivora',
      ingredients: 'sos roșii, mozzarella, șuncă, salami, bacon, cârnați',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-carnivora.jpg', // mixed meats
    },
    {
      name: 'Tonno e Cipolla',
      ingredients: 'sos roșii, mozzarella, ton, ceapă, măsline',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/tonno-e-cipolla.jpg', // tuna & onion
    },
    {
      name: 'Mortadella',
      ingredients: 'sos trufe, mozzarella, mortadella, pastă de trufe, roșii secchi, parmezan, cremă brânză',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-mortadella-al-pesto.jpg', // mortadella & truffle (using mortadella al pesto as closest)
    },
    {
      name: 'Crudo e Ruccola',
      ingredients: 'sos roșii, mozzarella, prosciutto crudo, roșii cherry, ruccola, parmezan, cremă aceto balsamico',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza cruddo-e-rucolla.jpg', // prosciutto & arugula
    },
    {
      name: 'Mortadella Al Pesto',
      ingredients: 'sos pesto, mozzarella, mortadella, ricotta, pesto, parmezan',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-mortadella-al-pesto.jpg', // mortadella & pesto
    },
    {
      name: 'Vegetariana',
      ingredients: 'sos roșii, mozzarella, ciuperci, măsline, dovlecei, vânătă',
      price32: '38 Lei',
      price40: '58 Lei',
      img: 'pizza/pizza-margherita.jpg', // vegetables (using margherita as closest)
    },
  ],
  grill: [
    {
      name: 'Mici',
      weight: '90g/bucată',
      price: '6 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // mici
    },
    {
      name: 'Ceafă',
      weight: '150g',
      price: '15 Lei',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', // pork neck
    },
    {
      name: 'Piept de porc',
      weight: '200g',
      price: '15 Lei',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', // pork belly
    },
    {
      name: 'Cârnați proaspeți',
      weight: '200g',
      price: '10 Lei',
      img: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=400&q=80', // fresh sausages
    },
    {
      name: 'Cârnați de Pleșcoi',
      weight: '150g',
      price: '15 Lei',
      img: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=400&q=80', // Plescoi sausages
    },
  ],
  grill_platouri: [
    {
      name: 'Platou pentru 2 persoane',
      persons: 2,
      price: '86 Lei',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
      items: [
        { label: 'Mici', qty: '4 bucăți', weight: '400g' },
        { label: 'Ceafă', qty: '2 bucăți', weight: '300g' },
        { label: 'Cârnați', qty: '4 bucăți', weight: '300g' },
        { label: 'Cartofi prăjiți', qty: '', weight: '400g' },
      ],
    },
    {
      name: 'Platou pentru 4 persoane',
      persons: 4,
      price: '172 Lei',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
      items: [
        { label: 'Mici', qty: '8 bucăți', weight: '800g' },
        { label: 'Ceafă', qty: '4 bucăți', weight: '600g' },
        { label: 'Cârnați', qty: '8 bucăți', weight: '600g' },
        { label: 'Cartofi prăjiți', qty: '', weight: '800g' },
      ],
    },
    {
      name: 'Platou pentru 6 persoane',
      persons: 6,
      price: '220 Lei',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
      items: [
        { label: 'Mici', qty: '12 bucăți', weight: '1200g' },
        { label: 'Ceafă', qty: '6 bucăți', weight: '900g' },
        { label: 'Cârnați', qty: '12 bucăți', weight: '900g' },
        { label: 'Cartofi prăjiți', qty: '', weight: '1200g' },
      ],
    },
  ],
  ciorbe: [
    {
      name: 'Ciorbă de văcuță',
      portion: '350g',
      price: '15 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // beef soup
    },
    {
      name: 'Ciorbă de fasole – produs de post',
      portion: '300g',
      price: '10 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // bean soup
    },
    {
      name: 'Ciorbă de fasole afumată cu oase',
      portion: '350g',
      price: '15 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // smoked bean soup
    },
    {
      name: 'Ciorbă de burtă',
      portion: '350g',
      price: '17 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // tripe soup
    },
  ],
  ciorbe_diverse: [
    { name: 'Smântână', price: '1 Lei' },
    { name: 'Pâine', price: '1 Lei' },
    { name: 'Ardei', price: '1 Lei' },
    { name: 'Sos dulce', price: '3 Lei' },
    { name: 'Sos picant', price: '3 Lei' },
    { name: 'Castravete murat', price: '2 Lei' },
    { name: 'Salată de varză', price: '5 Lei' },
  ],
  clatite: [
    {
      name: 'Clătite cu Nutella',
      price: '10 Lei (2 bucăți/porție)',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', // nutella
    },
    {
      name: 'Clătite cu dulceață de căpșuni',
      price: '10 Lei (2 bucăți/porție)',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', // strawberry jam
    },
    {
      name: 'Clătite cu dulceață de vișine',
      price: '10 Lei (2 bucăți/porție)',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', // sour cherry jam
    },
  ],
    bauturi: [
    { name: 'Apă 0.5L', desc: 'Rece', price: '5 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
    { name: 'Fuzetea de piersică și Hibiscus 0.5L', desc: 'Răcoritoare', price: '7 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
    { name: 'Pepsi 0.5L', desc: 'Răcoritoare', price: '7 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
  ],
  garnituri: [
    { name: 'Pâine', desc: 'Porție', price: '3 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
    {
      name: 'Cartofi',
      weight: '200g',
      price: '6 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // fries
    },
    {
      name: 'Cartofi cu brânză',
      weight: '250g',
      price: '10 Lei',
      img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80', // fries with cheese
    },
    { name: 'Ardei', price: '1 Lei' },
    { name: 'Sos dulce', price: '3 Lei' },
    { name: 'Sos picant', price: '3 Lei' },
    { name: 'Castravete murat', price: '2 Lei' },
    { name: 'Salată de varză', price: '5 Lei' },
  ],
  sosuri: [
    { name: 'Sos picant', desc: 'Porție', price: '3 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
    { name: 'Sos usturoi', desc: 'Porție', price: '3 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
    { name: 'Muștar', desc: 'Porție', price: '2 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
    { name: 'Smântână', desc: 'Porție', price: '3 lei', img: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
  ],
};

// === Basket Logic ===
const basket = [];
function addToBasket(item) {
  basket.push(item);
  alert(`${item.name} a fost adăugată în coș!`);
  // You can update this to show a basket UI or update a counter
}

// === Populate Menu Panels (with Crust Options for Pizza) ===
function populateMenu() {
  Object.keys(menuData).forEach(cat => {
    const panel = document.getElementById(cat);
    if (!panel) return;
    panel.innerHTML = '';
    // Add crust options for pizza
    if (cat === 'pizza') {
      const crustDiv = document.createElement('div');
      crustDiv.className = 'menu-item';
      crustDiv.style.gridColumn = '1 / -1';
      crustDiv.innerHTML = `
        <h4 style="color:#a10d1a;">Blat la alegere:</h4>
        <ul style="list-style: disc inside; color:#5a2323; margin-bottom:1rem;">
          <li>Blat Crocant</li>
          <li>Blat Napoletan</li>
        </ul>
      `;
      panel.appendChild(crustDiv);
    }
    if (cat === 'grill') {
      // Platouri subsection
      const platouriDiv = document.createElement('div');
      platouriDiv.className = 'menu-item';
      platouriDiv.style.gridColumn = '1 / -1';
      platouriDiv.innerHTML = `
        <h4 style="color:#a10d1a; margin-bottom:0.7rem;">Platouri</h4>
        <div style="display:flex; flex-wrap:wrap; gap:1.5rem; justify-content:center;">
          ${menuData.grill_platouri.map(platou => `
            <div style='background:#fff; border-radius:12px; box-shadow:0 2px 8px rgba(0,0,0,0.04); padding:1rem 1.2rem; margin-bottom:1.2rem; min-width:220px; max-width:320px; flex:1 1 220px;'>
              <img src='${platou.img}' alt='${platou.name}' style='width:100%; max-width:180px; border-radius:8px; margin:0 auto 0.7rem auto; display:block;'>
              <h5 style='color:#a10d1a; font-size:1.1rem; margin-bottom:0.3rem;'>${platou.name}</h5>
              <ul style='list-style:none; padding:0; margin:0 0 0.5rem 0;'>
                ${platou.items.map(item => `<li style='margin-bottom:0.2rem;'><span>${item.label}${item.qty ? ': ' + item.qty : ''}${item.weight ? ' (' + item.weight + ')' : ''}</span></li>`).join('')}
              </ul>
              <div style='font-weight:700; color:#e2b13c; font-size:1.08rem;'>${platou.price}</div>
            </div>
          `).join('')}
        </div>
      `;
      panel.appendChild(platouriDiv);
      // Then add regular grill items
      menuData[cat].forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <h4>${item.name}</h4>
          <p><strong>Greutate:</strong> ${item.weight}</p>
          <span class="price">${item.price}</span>
        `;
        panel.appendChild(div);
      });
    } else if (cat === 'garnituri') {
      menuData[cat].forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        if (item.weight) {
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p><strong>Greutate:</strong> ${item.weight}</p>
            <span class="price">${item.price}</span>
          `;
        } else {
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h4>${item.name}</h4>
            <span class="price">${item.price}</span>
          `;
        }
        panel.appendChild(div);
      });
    } else if (cat === 'ciorbe') {
      menuData[cat].forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <h4>${item.name}</h4>
          <p><strong>Porție:</strong> ${item.portion}</p>
          <span class="price">${item.price}</span>
        `;
        panel.appendChild(div);
      });
      // Diverse section
      const diverseDiv = document.createElement('div');
      diverseDiv.className = 'menu-item';
      diverseDiv.style.gridColumn = '1 / -1';
      diverseDiv.innerHTML = `
        <h4 style="color:#a10d1a; margin-top:1.5rem;">Diverse</h4>
        <ul style="list-style:none; padding:0; margin:0;">
          ${menuData.ciorbe_diverse.map(extra => `<li style='margin-bottom:0.3rem;'><span>${extra.name}</span> <span style='float:right; font-weight:600;'>${extra.price}</span></li>`).join('')}
        </ul>
      `;
      panel.appendChild(diverseDiv);
    } else if (cat === 'clatite') {
      menuData[cat].forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <h4>${item.name}</h4>
          <span class="price">${item.price}</span>
        `;
        panel.appendChild(div);
      });
    } else {
      menuData[cat].forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        if (cat === 'pizza') {
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p><strong>Ingrediente:</strong> ${item.ingredients}</p>
            <div class="price"><span>32 cm: ${item.price32}</span> &nbsp;|&nbsp; <span>40 cm: ${item.price40}</span></div>
          `;
          div.style.cursor = 'pointer';
          div.addEventListener('click', () => addToBasket(item));
        } else if (cat === 'grill') {
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p><strong>Greutate:</strong> ${item.weight}</p>
            <span class="price">${item.price}</span>
          `;
        } else {
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
            <span class="price">${item.price}</span>
          `;
        }
        panel.appendChild(div);
      });
    }
  });
}
populateMenu();

// === Menu Tabs Logic ===
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    document.querySelectorAll('.menu-panel').forEach(panel => panel.classList.remove('active'));
    const target = this.getAttribute('data-tab');
    document.getElementById(target).classList.add('active');
  });
});

// === Footer Year ===
document.getElementById('an_curent').textContent = new Date().getFullYear();

// === Contact Form (Optional) ===
document.querySelectorAll('.contact-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    form.reset();
    alert('Mesajul a fost trimis! Vă vom contacta în curând.');
  });
});

// === Sticky Menu Functionality ===
const stickyMenuContainer = document.querySelector('.sticky-menu-container');
const menuSection = document.querySelector('.meniu-section');

if (stickyMenuContainer && menuSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        stickyMenuContainer.classList.remove('sticky-active');
      } else {
        stickyMenuContainer.classList.add('sticky-active');
      }
    });
  }, {
    threshold: 0,
    rootMargin: '-80px 0px 0px 0px' // Adjust based on header height
  });

  observer.observe(menuSection);
} 