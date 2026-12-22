const wonders = [
    {
        name: "Vịnh Hạ Long",
        image: "images/1-vinh-ha-long.jpg",
        width: 738,
        height: 414,
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        name: "Hang Sơn Đoòng",
        image: "images/2-son-doong.jpg",
        width: 678,
        height: 452,
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        name: "Thác Bản Giốc",
        image: "images/3-thac-ban-gioc.jpg",
        width: 675,
        height: 453,
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        name: "Fansipan",
        image: "images/4-fansipan.jpg",
        width: 547,
        height: 365,
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        name: "Đồng bằng sông Cửu Long",
        image: "images/5-mekong.jpg",
        width: 574,
        height: 348,
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
        name: "Động Phong Nha",
        image: "images/6-phong-nha.jpg",
        width: 596,
        height: 335,
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

const wonderList = document.getElementById("wonder-list");

wonders.forEach(function(wonder, index) {
    const wonderCard = document.createElement("article");

    wonderCard.className = "card";

    wonderCard.innerHTML = `
        <img
            src="${wonder.image}"
            alt="${wonder.name}"
            width="${wonder.width}"
            height="${wonder.height}"
            loading="lazy"
        >

        <div class="card-content">
            <h2>${index + 1}. ${wonder.name}</h2>
            <p>${wonder.description}</p>
        </div>
    `;

    wonderList.appendChild(wonderCard);
});
