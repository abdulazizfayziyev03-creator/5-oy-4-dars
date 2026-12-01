
alert("Sizda hozir random sonlar chiqishni boshlaydi!");

let randomSon = Math.floor(Math.random() * 100) + 1;

alert("Random orqali chiqqan son: " + randomSon);

let kopaytirish = randomSon * 2;

let davomEtish = confirm(
    "Biz random sonni 2 ga ko'paytirmoqchi va bo'lmoqchimiz!"
);

let bolish = kopaytirish / 2;

let qoldiq = randomSon % 3;

alert(
    "Random orqali chiqqan son: " + randomSon + " edi\n" +
    "Biz uni 2 ga ko'paytirib " + kopaytirish + " sonini chiqardik,\n" +
    "va shu sonni 2 ga bo'lib: " + bolish + " sonini chiqardik,\n" +
    "va shu sonni 3 ga bo'lgandagi qoldiq: " + qoldiq + " sonini chiqardik"
);
