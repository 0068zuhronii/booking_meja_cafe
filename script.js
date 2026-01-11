/* ================================
   KONFIGURASI LOGIN
================================ */
const ADMIN_PASSWORD = "Admin@123";
const CUSTOMER_PASSWORD = "Cust@123";

/* ================================
   TOGGLE PASSWORD
================================ */
function togglePassword(){
    const pw = document.getElementById("password");
    const icon = document.querySelector(".toggle-password");
    if(pw.type === "password"){
        pw.type = "text";
        icon.innerHTML = "🙈";
    } else {
        pw.type = "password";
        icon.innerHTML = "👁️";
    }
}

/* ================================
   LOGIN
================================ */
function login(){
    const role = document.getElementById("role").value;
    const email = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if(!email || !password){
        alert("❌ Email dan password wajib diisi!");
        return;
    }
    // ================================
// VALIDASI USERNAME (SEBELUM @)
// ================================
if(!email.includes("@gmail.com")){
    alert("❌ Email harus menggunakan @gmail.com");
    return;
}

const usernamePart = email.split("@")[0];

// minimal 5 karakter sebelum @
if(usernamePart.length < 5){
    alert("❌ Username (sebelum @) minimal 5 karakter!");
    return;
}

// tidak boleh hanya angka
if(/^\d+$/.test(usernamePart)){
    alert("❌ Username tidak boleh hanya angka!");
    return;
}


    if(!email.endsWith("@gmail.com")){
        alert("❌ Email harus menggunakan @gmail.com");
        return;
    }

    document.getElementById("loginCard").classList.add("hidden");
    document.getElementById("customer").classList.add("hidden");
    document.getElementById("admin").classList.add("hidden");

    if(role === "admin"){
        if(password === ADMIN_PASSWORD){
            alert("👑 Login admin berhasil");
            document.getElementById("admin").classList.remove("hidden");
            localStorage.setItem("role","admin");
            tampilAdmin();
        } else {
            alert("❌ Password admin salah!");
            document.getElementById("loginCard").classList.remove("hidden");
        }
    }

    if(role === "customer"){
        if(password === CUSTOMER_PASSWORD){
            alert("☕ Login customer berhasil");
            document.getElementById("customer").classList.remove("hidden");
            localStorage.setItem("role","customer");
            localStorage.setItem("email", email);
            tampilCustomer();
        } else {
            alert("❌ Password customer salah!");
            document.getElementById("loginCard").classList.remove("hidden");
        }
    }
}

/* ================================
   BOOKING CUSTOMER (NO PHP)
================================ */
function buatBooking(){
    const email = localStorage.getItem("email");
    const tanggal = document.getElementById("tanggal").value;
    const jam = document.getElementById("jam").value;
    const orang = parseInt(document.getElementById("orang").value);

    if(!tanggal || !jam || !orang){
        alert("❌ Semua data booking wajib diisi!");
        return;
    }

    const hour = parseInt(jam.split(":")[0]);
    if(hour < 8 || hour > 22){
        alert("❌ Jam operasional hanya 08.00 – 22.00");
        return;
    }

    if(orang < 1 || orang > 8){
        alert("❌ Kapasitas maksimal hanya 8 orang!");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

   bookings.push({
    id: Date.now(), // 🔥 INI KUNCINYA
    email,
    tanggal,
    jam,
    orang,
    status: "pending"
});


    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("✅ Booking berhasil! Menunggu konfirmasi admin ☕");

    tampilCustomer();
    tampilAdmin();
}

/* ================================
   TAMPILKAN ADMIN
================================ */
function tampilAdmin(){
    const list = document.getElementById("adminList");
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    list.innerHTML = "";

    if(data.length === 0){
        list.innerHTML = "<li>Belum ada booking</li>";
        return;
    }

    data.forEach((b,i)=>{
        list.innerHTML += `
        <li>
            📧 ${b.email}<br>
            📅 ${b.tanggal}<br>
            ⏰ ${b.jam}<br>
            👥 ${b.orang} orang<br>
            🔖 ${b.status === 'confirmed' ? '✅ Dikonfirmasi' : '❌ Belum'}<br>
            ${b.status === 'pending' ? `<button onclick="konfirmasi(${b.id})">Konfirmasi ✅</button>` : ""}
            ${b.status === 'confirmed' ? '<input type="checkbox" checked disabled> Sudah dikonfirmasi' : ''}

        </li>`;
    });
}
function konfirmasi(id){
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings = bookings.map(b=>{
        if(b.id === id){
            b.status = "confirmed";
        }
        return b;
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("✅ Booking berhasil dikonfirmasi");
    tampilAdmin();
    tampilCustomer();
}

/* ================================
   TAMPILKAN CUSTOMER
================================ */
function tampilCustomer(){
    const email = localStorage.getItem("email");
    const list = document.getElementById("customerList");
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    list.innerHTML = "";

    const myBooking = data.filter(b => b.email === email);

    if(myBooking.length === 0){
        list.innerHTML = "<li>Belum ada booking</li>";
        return;
    }

    myBooking.forEach(b=>{
        list.innerHTML += `
        <li>
            📅 ${b.tanggal} ⏰ ${b.jam}
            👥 ${b.orang} orang
            🔖 ${b.status === "confirmed" ? "✅ Dikonfirmasi" : "❌ Belum"}
        </li>`;
    });
}

/* ================================
   LOGOUT
================================ */
function logout(){
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    document.getElementById("customer").classList.add("hidden");
    document.getElementById("admin").classList.add("hidden");
    document.getElementById("loginCard").classList.remove("hidden");
    alert("👋 Logout berhasil");
}

/* ================================
   RESET ADMIN
================================ */
function resetSemua(){
    if(confirm("⚠️ Reset semua booking?")){
        localStorage.removeItem("bookings");
        tampilAdmin();
        alert("✅ Semua booking dihapus");
    }
}

/* ================================
   BACKGROUND LOVE
================================ */
function love(){
    const bg = document.getElementById("loveBg");
    const span = document.createElement("span");
    span.className = "love";
    span.innerHTML = "❤";
    span.style.left = Math.random()*100+"vw";
    span.style.fontSize = (12+Math.random()*20)+"px";
    span.style.animationDuration = (6+Math.random()*6)+"s";
    bg.appendChild(span);
    setTimeout(()=>span.remove(),12000);
}
setInterval(love,500);

/* ================================
   SET MIN TANGGAL
================================ */
window.onload = ()=>{
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("tanggal").setAttribute("min", today);
};
