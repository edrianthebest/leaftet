var map = L.map('map').setView([14.411855, 121.450001], 11);

L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    attribution: '&copy; <a href="https://www.google.com/maps">Google Maps</a>'
}).addTo(map);

var locations = [
    { 
        coords: [14.412931, 121.448411], 
        name: "CCS Department", 
        note: "Our department — the place where friendships began, laughter echoed, and countless lessons were learned. It’s where our journey as future IT professionals truly started.",
        image: "assets/img1.jpg"
    },
    { 
        coords: [14.4215053, 121.4454965], 
        name: "Pandayan Bookshop", 
        note: "The haven for all our academic needs and a treasure trove of knowledge. It’s more than just a bookstore; it’s where we fueled our passion for learning and growth.",
        image: "assets/img6.png"
    },
    { 
        coords: [14.4371531, 121.447243], 
        name: "Coffee Co", 
        note: "Our favorite coffee shop to unwind and recharge. It’s more than just a place to grab a cup of coffee; it’s where we share stories, dreams, and laughter over our favorite brews.",
        image: "assets/img5.jpg"
    },
    { 
        coords: [14.4219539, 121.4457152], 
        name: "Jollibee Siniloan", 
        note: "The go-to place for our group meals and celebrations. It’s more than just a fast-food joint; it’s where we bond over our favorite meals and create joyful memories together.",
        image: "assets/img4.png"
    },
    { 
        coords: [14.442145,121.5107373], 
        name: "IMall Famy", 
        note: "A palce where we usually go to buy groceries and hang out during weekends. It's more than just a mall; it's where we create fun memories together outside of school.",
        image: "assets/img2.jpg"
    }
];

locations.forEach(function(location) {
    var marker = L.marker(location.coords).addTo(map);

    var popupContent = `
        <div style="font-family: 'Segoe UI', sans-serif; min-width: 220px;">
            ${location.image ? `<img class="popup-image" src="${location.image}" alt="${location.name}">` : ''}
            <h3 style="margin: 8px 0; color: #333; font-size: 1.2em;">${location.name}</h3>
            <p style="margin: 0; color: #666; line-height: 1.4;">${location.note}</p>
        </div>
    `;

    marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: 'custom-popup'
    });
});

