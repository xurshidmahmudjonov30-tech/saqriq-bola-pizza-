let ovqatlar = [
  {
    name: "Burger",
    price: 50000,
  },
  {
    name: "Pizza",
    price: 600000,
  },
  {
    name: "Lavash",
    price: 470000,
  },
];
console.log(ovqatlar)
console.log("===== RESTORAN MENYUSI =====");
console.log(ovqatlar[0].name + " - " + ovqatlar[0].price + " so'm");
console.log(ovqatlar[1].name + " - " + ovqatlar[1].price + " so'm");
console.log(ovqatlar[2].name + " - " + ovqatlar[2].price + " so'm");
console.log("Jami taomlar: " + ovqatlar.length);

let qoshish = confirm("Menyuga yangi taom qo'shmoqchimisiz?");
if (qoshish) {
  let taom = prompt("Taom nomini kiriting:");
  let narxi = prompt("Taom narxini kiriting:");
  ovqatlar.push({ name: taom, price: narxi });
} else {
  alert("Ovqat qo'shish bekor qilindi")
}

let ochirish = confirm("Birinchi taomni o'chirmoqchimisiz?");
if (ochirish) {
  alert(ovqatlar[0].name + " menyudan o'chirildi");
  ovqatlar.shift();
} else{
    alert("Birinchi taomni o'chiqish bekor qilindi")
}

let osh = confirm("Menyu boshiga osh qo'shilsinmi?");
if (osh) {
  ovqatlar.unshift({ name: "Osh", price: 40000 });
} else{
    alert("Boshiga osh qo'shish bekor qilindi")
}

let oxirgi = confirm("Menyudagi oxirgi taomni o'chirmoqchimisiz?");
if (oxirgi) {
  ovqatlar.pop();
} else{
    alert("Oxirgi taomni o'chirish bekor qilindi")  
}

console.log("===== YANGILANGAN MENYU =====");
if (ovqatlar[0]) console.log(ovqatlar[0].name + " - " + ovqatlar[0].price + " so'm");
if (ovqatlar[1]) console.log(ovqatlar[1].name + " - " + ovqatlar[1].price + " so'm");
if (ovqatlar[2]) console.log(ovqatlar[2].name + " - " + ovqatlar[2].price + " so'm");
if (ovqatlar[3]) console.log(ovqatlar[3].name + " - " + ovqatlar[3].price + " so'm");
console.log("Jami taomlar: " + ovqatlar.length);