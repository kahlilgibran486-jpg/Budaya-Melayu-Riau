/* =====================================
   BUDAYA MELAYU RIAU
===================================== */

/* ========= ELEMENT ========= */

const navbar = document.querySelector(".navbar");
const menu = document.querySelector(".menu");
const menuToggle = document.querySelector(".menu-toggle");
const topBtn = document.querySelector(".topBtn");

/* ========= STICKY NAVBAR ========= */

window.addEventListener("scroll", () => {

    if (navbar) {

        navbar.classList.toggle("scrolled", window.scrollY > 80);

    }

});

/* ========= HAMBURGER ========= */

if (menuToggle && menu) {

    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("active");

    });

}

/* ========= CLOSE MENU ========= */

document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {

        if (menu) menu.classList.remove("active");

    });

});

/* ========= BACK TO TOP ========= */

if (topBtn) {

    window.addEventListener("scroll", () => {

        topBtn.classList.toggle("active", window.scrollY > 300);

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}

/* ========= SCROLL REVEAL ========= */

const revealItems = document.querySelectorAll(

".card,.pakaian-card,.rumah-card,.tradisi-card,.gallery img,.tentang"

);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

revealItems.forEach(item=>{

item.classList.add("hidden");

observer.observe(item);

});

/* ========= ACTIVE MENU ========= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

if(window.scrollY >= section.offsetTop-150){

current=section.id;

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#" + current){

link.classList.add("active");

}

});

});

/* ========= SMOOTH SCROLL ========= */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/* ========= LOADING ========= */

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/* =====================================
      DATA DETAIL
===================================== */

const detailData={

//Makanan Tradisional
"gulai-patin":{

title:"Gulai Ikan Patin",

image:"gp.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Gulai Ikan Patin merupakan salah satu makanan tradisional khas Melayu Riau yang sangat populer dan menjadi ikon kuliner daerah. Hidangan ini menggunakan ikan patin segar yang dimasak dengan kuah santan berpadu rempah-rempah seperti kunyit, jahe, lengkuas, serai, dan asam kandis sehingga menghasilkan cita rasa gurih, sedikit asam, serta kaya akan aroma rempah. Gulai Patin sering disajikan dalam acara adat, kenduri, perayaan hari besar, hingga jamuan untuk menyambut tamu sebagai wujud keramahan masyarakat Melayu.
</p>

<h3> Bahan</h3>

<ul>
<li>1 ekor ikan patin segar</li>
<li>500 ml santan</li>
<li>2 batang serai, memarkan</li>
<li>2 cm lengkuas, memarkan</li>
<li>2 lembar daun kunyit</li>
<li>3 buah asam kandis</li>
<li>6 siung bawang merah</li>
<li>4 siung bawang putih</li>
<li>5 buah cabai merah</li>
<li>2 cm kunyit</li>
<li>2 cm jahe</li>
<li>Garam dan gula secukupnya</li>
</ul>

<h3> Cara Membuat</h3>

<ol>
<li>Haluskan bawang merah, bawang putih, cabai, kunyit, dan jahe.</li>
<li>Tumis bumbu halus hingga harum, kemudian masukkan serai, lengkuas, daun kunyit, dan asam kandis.</li>
<li>Tuangkan santan sambil terus diaduk agar tidak pecah.</li>
<li>Masukkan ikan patin yang telah dibersihkan ke dalam kuah.</li>
<li>Tambahkan garam dan gula sesuai selera.</li>
<li>Masak dengan api sedang hingga ikan matang dan bumbu meresap sempurna.</li>
<li>Angkat dan sajikan selagi hangat.</li>
</ol>

<h3> Nilai Budaya</h3>

<p>
Bagi masyarakat Melayu Riau, Gulai Ikan Patin bukan sekadar hidangan sehari-hari, tetapi juga memiliki makna budaya sebagai simbol kebersamaan, penghormatan kepada tamu, dan rasa syukur atas hasil alam, khususnya ikan patin yang banyak ditemukan di sungai-sungai Riau. Oleh karena itu, hidangan ini hampir selalu hadir dalam berbagai acara adat dan perayaan penting.
</p>

`

},
"mie-lendir":{

title:"Mie Lendir",

image:"ml.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Mie Lendir merupakan salah satu kuliner tradisional khas Kota Pekanbaru, Provinsi Riau, yang telah dikenal sejak puluhan tahun lalu. Nama "Mie Lendir" berasal dari kuahnya yang kental dan lembut, bukan karena berlendir. Kuah tersebut dibuat dari perpaduan kacang tanah, ubi jalar, santan, dan berbagai rempah pilihan sehingga menghasilkan cita rasa gurih, sedikit manis, dan kaya akan aroma khas Melayu. Hidangan ini biasanya disajikan sebagai menu sarapan dan menjadi salah satu makanan favorit masyarakat Riau karena mengenyangkan serta memiliki cita rasa yang unik.
</p>

<h3> Bahan</h3>

<ul>
<li>250 gram mie kuning</li>
<li>100 gram tauge</li>
<li>2 butir telur rebus</li>
<li>2 batang daun kucai</li>
<li>Bawang goreng secukupnya</li>
<li>150 gram kacang tanah goreng</li>
<li>100 gram ubi jalar rebus</li>
<li>4 siung bawang merah</li>
<li>3 siung bawang putih</li>
<li>Merica secukupnya</li>
<li>500 ml santan</li>
<li>Garam dan gula secukupnya</li>
</ul>

<h3> Cara Membuat</h3>

<ol>
<li>Rebus mie kuning hingga matang, kemudian tiriskan.</li>
<li>Haluskan kacang tanah, ubi jalar, bawang merah, bawang putih, dan merica.</li>
<li>Tumis bumbu halus hingga harum.</li>
<li>Masukkan santan sambil terus diaduk hingga mendidih.</li>
<li>Masukkan kacang dan ubi yang telah dihaluskan hingga kuah menjadi kental.</li>
<li>Tambahkan garam dan gula sesuai selera.</li>
<li>Susun mie, tauge, dan telur rebus di dalam mangkuk.</li>
<li>Siram dengan kuah, lalu taburi daun kucai dan bawang goreng sebelum disajikan.</li>
</ol>

<h3> Nilai Budaya</h3>

<p>
Mie Lendir merupakan salah satu identitas kuliner masyarakat Pekanbaru yang diwariskan secara turun-temurun. Hidangan ini banyak dijual di warung tradisional pada pagi hari dan menjadi simbol kekayaan kuliner Melayu Riau yang memanfaatkan bahan-bahan lokal seperti kacang tanah dan ubi jalar.
</p>

`

},
"bolu-kemojo":{

title:"Bolu Kemojo",

image:"bk.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Bolu Kemojo merupakan kue tradisional khas Melayu Riau yang memiliki bentuk menyerupai bunga kamboja dengan enam hingga delapan kelopak. Nama "Kemojo" sendiri berasal dari bentuk cetakannya yang menyerupai bunga tersebut. Kue ini memiliki tekstur lembut, rasa manis yang pas, serta aroma harum dari daun pandan dan santan. Bolu Kemojo hampir selalu hadir dalam berbagai acara adat Melayu seperti pernikahan, kenduri, penyambutan tamu, hingga perayaan hari besar keagamaan sebagai simbol penghormatan kepada para tamu.
</p>

<h3> Bahan</h3>

<ul>
<li>250 gram tepung terigu</li>
<li>200 gram gula pasir</li>
<li>4 butir telur</li>
<li>400 ml santan</li>
<li>100 gram margarin cair</li>
<li>100 ml air pandan</li>
<li>1 lembar daun pandan</li>
<li>½ sendok teh vanili</li>
<li>Sejumput garam</li>
</ul>

<h3> Cara Membuat</h3>

<ol>
<li>Kocok telur dan gula hingga tercampur rata.</li>
<li>Masukkan santan sedikit demi sedikit sambil diaduk.</li>
<li>Tambahkan tepung terigu, vanili, dan garam.</li>
<li>Masukkan margarin cair dan air pandan, lalu aduk hingga adonan halus.</li>
<li>Tuang adonan ke dalam cetakan Bolu Kemojo yang telah diolesi margarin.</li>
<li>Panggang dalam oven bersuhu sekitar 170°C selama 40–50 menit hingga matang.</li>
<li>Angkat, dinginkan, kemudian sajikan.</li>
</ol>

<h3> Nilai Budaya</h3>

<p>
Bolu Kemojo menjadi salah satu ikon kuliner khas Melayu Riau yang melambangkan keramahan dan kebersamaan. Kue ini sering dijadikan sajian utama saat menerima tamu kehormatan maupun dalam berbagai upacara adat sebagai bentuk penghormatan dan rasa syukur.
</p>

`

},
"asidah":{

title:"Asidah",

image:"ka1.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Asidah merupakan makanan tradisional masyarakat Melayu yang mendapat pengaruh dari budaya Timur Tengah dan telah berkembang di wilayah Riau sejak lama. Hidangan ini memiliki tekstur lembut menyerupai bubur kental dengan rasa manis yang berasal dari gula dan aroma khas rempah-rempah seperti kayu manis, cengkeh, dan kapulaga. Asidah umumnya disajikan pada acara keagamaan, peringatan hari besar Islam, maupun berbagai kegiatan adat sebagai simbol rasa syukur dan kebersamaan.
</p>

<h3> Bahan</h3>

<ul>
<li>250 gram tepung terigu</li>
<li>500 ml santan</li>
<li>150 gram gula pasir</li>
<li>50 gram mentega</li>
<li>1 batang kayu manis</li>
<li>3 butir cengkeh</li>
<li>2 butir kapulaga</li>
<li>Sejumput garam</li>
<li>Kismis atau kacang sebagai hiasan (opsional)</li>
</ul>

<h3> Cara Membuat</h3>

<ol>
<li>Panaskan santan bersama kayu manis, cengkeh, kapulaga, gula, dan garam hingga mendidih.</li>
<li>Masukkan tepung terigu sedikit demi sedikit sambil terus diaduk agar tidak menggumpal.</li>
<li>Tambahkan mentega dan aduk hingga adonan mengental, licin, dan matang.</li>
<li>Masak menggunakan api kecil sambil terus diaduk hingga teksturnya lembut.</li>
<li>Tuang ke dalam wadah saji.</li>
<li>Hiasi dengan kismis atau kacang sesuai selera sebelum disajikan.</li>
</ol>

<h3> Nilai Budaya</h3>

<p>
Asidah merupakan salah satu warisan kuliner Melayu yang mencerminkan akulturasi budaya Arab dan Melayu. Hidangan ini sering disajikan pada acara keagamaan, kenduri, serta perayaan adat sebagai simbol rasa syukur, kebersamaan, dan penghormatan kepada para tamu.
</p>

`

},

// Rumah Adat
"rumah-lontik":{

title:"Rumah Lontik",

image:"rl.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Rumah Lontik merupakan rumah adat khas masyarakat Kabupaten Kampar, Provinsi Riau. Nama "Lontik" berasal dari bentuk atap rumah yang melengkung ke atas menyerupai perahu atau tanduk kerbau. Rumah ini dibangun sebagai rumah panggung menggunakan kayu pilihan agar tahan terhadap banjir, cuaca tropis, dan serangan binatang. Selain berfungsi sebagai tempat tinggal, Rumah Lontik juga menjadi lambang identitas budaya masyarakat Melayu Kampar yang masih mempertahankan nilai-nilai adat dan kehidupan kekeluargaan.
</p>

<h3>Ciri Khas Arsitektur</h3>

<ul>
<li>Berbentuk rumah panggung.</li>
<li>Atap melengkung ke atas menyerupai perahu.</li>
<li>Menggunakan kayu sebagai bahan utama bangunan.</li>
<li>Dihiasi ukiran bermotif flora khas Melayu.</li>
<li>Memiliki tangga di bagian depan sebagai akses masuk.</li>
<li>Ruangan dibagi menjadi ruang tamu, ruang keluarga, dan kamar.</li>
</ul>

<h3> Filosofi</h3>

<p>
Lengkungan atap Rumah Lontik melambangkan perjalanan hidup manusia yang selalu berusaha menuju kebaikan. Bentuk rumah panggung mencerminkan kemampuan masyarakat Melayu dalam menyesuaikan diri dengan kondisi alam. Ukiran-ukiran pada dinding melambangkan harapan akan kehidupan yang harmonis, makmur, dan penuh keberkahan.
</p>

<h3> Fungsi</h3>

<ul>
<li>Tempat tinggal keluarga.</li>
<li>Tempat musyawarah keluarga.</li>
<li>Lokasi penyelenggaraan acara adat.</li>
<li>Tempat menerima tamu kehormatan.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Rumah Lontik mencerminkan nilai gotong royong, kekeluargaan, penghormatan kepada orang tua, serta keharmonisan masyarakat Melayu dengan alam sekitarnya.
</p>

`

},

"rumah-selaso":{

title:"Rumah Selaso Jatuh Kembar",

image:"rsjk.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Rumah Selaso Jatuh Kembar merupakan rumah adat resmi Provinsi Riau yang dahulu digunakan sebagai balai pertemuan masyarakat Melayu. Nama "Selaso Jatuh Kembar" berasal dari bentuk lantainya yang bertingkat atau lebih rendah pada bagian selasar dibandingkan ruang utama. Bangunan ini tidak digunakan sebagai tempat tinggal, melainkan sebagai pusat kegiatan adat, musyawarah, penyelesaian sengketa, dan berbagai kegiatan kemasyarakatan.
</p>

<h3>Ciri Khas Arsitektur</h3>

<ul>
<li>Rumah panggung berbahan kayu.</li>
<li>Memiliki selasar yang lebih rendah dari ruang utama.</li>
<li>Dilengkapi banyak tiang penyangga.</li>
<li>Dihiasi ukiran bermotif tumbuhan dan kaligrafi Melayu.</li>
<li>Memiliki ruang utama yang luas untuk musyawarah.</li>
</ul>

<h3>Filosofi</h3>

<p>
Perbedaan tinggi lantai melambangkan penghormatan terhadap tamu serta pentingnya tata krama dalam kehidupan masyarakat Melayu. Bangunan ini juga mencerminkan semangat demokrasi, kebersamaan, dan penyelesaian masalah melalui musyawarah.
</p>

<h3> Fungsi</h3>

<ul>
<li>Tempat musyawarah adat.</li>
<li>Penyelesaian sengketa masyarakat.</li>
<li>Penyambutan tamu penting.</li>
<li>Pelaksanaan upacara adat.</li>
<li>Kegiatan sosial masyarakat.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Rumah Selaso Jatuh Kembar melambangkan persatuan, kebijaksanaan, dan budaya musyawarah yang menjadi salah satu ciri khas masyarakat Melayu Riau.
</p>

`

},
"rumah-lipat-kajang":{

title:"Rumah Lipat Kajang",

image:"rlk.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Rumah Lipat Kajang merupakan salah satu rumah adat tradisional masyarakat Melayu Riau yang dikenal dengan bentuk atapnya menyerupai lipatan kain kajang. Rumah ini dibangun sebagai rumah panggung menggunakan kayu berkualitas tinggi dan dirancang agar mampu menghadapi kondisi lingkungan yang lembap serta rawan banjir. Keunikan bentuk atapnya menjadi salah satu ciri khas arsitektur Melayu yang masih dapat ditemukan hingga saat ini.
</p>

<h3> Ciri Khas Arsitektur</h3>

<ul>
<li>Rumah panggung berbahan kayu.</li>
<li>Atap berbentuk lipatan kajang.</li>
<li>Menggunakan tiang-tiang penyangga yang kokoh.</li>
<li>Memiliki banyak ventilasi untuk sirkulasi udara.</li>
<li>Dilengkapi ukiran bermotif flora Melayu.</li>
</ul>

<h3> Filosofi</h3>

<p>
Bentuk atap yang sederhana namun kokoh melambangkan kehidupan masyarakat Melayu yang rendah hati, bijaksana, serta mampu menghadapi berbagai tantangan hidup. Rumah panggung juga menunjukkan kepedulian terhadap lingkungan alam dan kemampuan beradaptasi dengan kondisi geografis Riau.
</p>

<h3> Fungsi</h3>

<ul>
<li>Tempat tinggal keluarga.</li>
<li>Tempat berkumpul bersama keluarga besar.</li>
<li>Pelaksanaan acara adat.</li>
<li>Penerimaan tamu kehormatan.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Rumah Lipat Kajang menggambarkan nilai kesederhanaan, kebersamaan, penghormatan terhadap adat, dan hubungan harmonis antara manusia dengan alam.
</p>

`

},

// Seni dan Tradisi
"tari-zapin":{

title:"Tari Zapin",

image:"tz.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Tari Zapin merupakan salah satu tarian tradisional Melayu yang sangat populer di Provinsi Riau. Tarian ini diperkirakan mulai berkembang sekitar abad ke-16 melalui pengaruh para pedagang dan ulama dari Timur Tengah, khususnya Yaman, yang datang untuk berdagang sekaligus menyebarkan agama Islam. Awalnya Tari Zapin digunakan sebagai media dakwah, kemudian berkembang menjadi seni pertunjukan yang menjadi bagian penting dari budaya Melayu.
</p>

<h3> Ciri Khas</h3>

<ul>
<li>Gerakan kaki yang cepat dan ritmis.</li>
<li>Diiringi musik gambus dan marwas.</li>
<li>Biasanya dibawakan secara berpasangan.</li>
<li>Menggunakan pakaian adat Melayu.</li>
<li>Gerakan penuh kesopanan dan kelembutan.</li>
</ul>

<h3> Makna</h3>

<p>
Tari Zapin melambangkan keharmonisan, kerja sama, serta nilai-nilai kesopanan dalam kehidupan masyarakat Melayu. Setiap gerakan menggambarkan keseimbangan antara kehidupan dunia dan spiritual.
</p>

<h3> Fungsi</h3>

<ul>
<li>Penyambutan tamu kehormatan.</li>
<li>Festival budaya.</li>
<li>Pernikahan adat.</li>
<li>Perayaan hari besar.</li>
<li>Pertunjukan seni.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Tari Zapin menjadi simbol identitas budaya Melayu Riau sekaligus mencerminkan perpaduan nilai agama, adat, dan kesenian yang diwariskan secara turun-temurun.
</p>

`

},
"kompang":{

title:"Kompang",

image:"kp.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Kompang merupakan alat musik tradisional Melayu berbentuk rebana yang dimainkan dengan cara dipukul menggunakan telapak tangan. Tradisi Kompang berkembang seiring masuknya budaya Islam ke wilayah Nusantara dan hingga kini masih menjadi bagian penting dalam berbagai upacara adat masyarakat Melayu Riau.
</p>

<h3> Ciri Khas</h3>

<ul>
<li>Terbuat dari kayu dan kulit kambing.</li>
<li>Dimainkan secara berkelompok.</li>
<li>Mengiringi syair pujian dan selawat.</li>
<li>Menghasilkan irama yang kompak dan dinamis.</li>
</ul>

<h3> Makna</h3>

<p>
Permainan Kompang melambangkan kebersamaan, persatuan, dan semangat gotong royong dalam masyarakat Melayu.
</p>

<h3> Fungsi</h3>

<ul>
<li>Menyambut tamu.</li>
<li>Mengiringi pengantin.</li>
<li>Perayaan Maulid Nabi.</li>
<li>Festival budaya.</li>
<li>Pertunjukan seni.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Kompang menjadi simbol perpaduan budaya Melayu dengan nilai-nilai Islam yang masih dilestarikan hingga sekarang.
</p>

`

},
"pacu-jalur":{

title:"Pacu Jalur",

image:"pj.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Pacu Jalur merupakan tradisi perlombaan perahu panjang khas Kabupaten Kuantan Singingi, Provinsi Riau. Tradisi ini telah berlangsung sejak abad ke-17 dan awalnya digunakan sebagai sarana transportasi masyarakat di sepanjang Sungai Kuantan. Seiring waktu, Pacu Jalur berkembang menjadi perlombaan yang diselenggarakan setiap tahun dan menjadi salah satu ikon budaya Riau yang dikenal hingga mancanegara.
</p>

<h3> Ciri Khas</h3>

<ul>
<li>Menggunakan perahu kayu panjang (jalur).</li>
<li>Satu perahu dapat diisi 40–60 orang pendayung.</li>
<li>Diiringi musik tradisional dan sorak penonton.</li>
<li>Memiliki hiasan ukiran khas Melayu.</li>
<li>Diselenggarakan di Sungai Kuantan.</li>
</ul>

<h3> Makna</h3>

<p>
Pacu Jalur melambangkan kerja sama, kekompakan, semangat juang, dan persatuan masyarakat. Keberhasilan sebuah tim bergantung pada koordinasi seluruh pendayung.
</p>

<h3> Fungsi</h3>

<ul>
<li>Festival budaya tahunan.</li>
<li>Pelestarian tradisi Melayu.</li>
<li>Daya tarik wisata.</li>
<li>Ajang silaturahmi masyarakat.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Pacu Jalur mengajarkan pentingnya kebersamaan, gotong royong, sportivitas, dan kecintaan terhadap warisan budaya Melayu yang telah diwariskan lintas generasi.
</p>

`

},

 //Pakaian Adat

"teluk-belanga":{

title:"Teluk Belanga",

image:"tb.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Teluk Belanga merupakan pakaian adat tradisional laki-laki Melayu yang menjadi salah satu identitas budaya masyarakat Riau. Busana ini telah digunakan sejak masa Kesultanan Melayu dan hingga kini masih dikenakan dalam berbagai acara adat maupun kegiatan resmi. Pakaian ini terdiri atas baju berlengan panjang, celana panjang, kain samping (songket), serta tanjak sebagai penutup kepala. Desainnya yang sederhana namun elegan mencerminkan karakter masyarakat Melayu yang santun dan berwibawa.
</p>

<h3> Ciri Khas</h3>

<ul>
<li>Baju berlengan panjang dengan kerah Teluk Belanga.</li>
<li>Menggunakan celana panjang yang senada.</li>
<li>Dilengkapi kain songket yang dililit di pinggang.</li>
<li>Memakai tanjak sebagai penutup kepala.</li>
<li>Didominasi warna-warna yang melambangkan kehormatan dan kebesaran.</li>
</ul>

<h3> Filosofi</h3>

<p>
Teluk Belanga melambangkan kesederhanaan, kehormatan, serta tanggung jawab seorang laki-laki Melayu. Penggunaan tanjak menunjukkan penghormatan terhadap adat, sedangkan kain songket melambangkan kemakmuran dan martabat.
</p>

<h3> Penggunaan</h3>

<ul>
<li>Upacara adat Melayu.</li>
<li>Pernikahan.</li>
<li>Penyambutan tamu kehormatan.</li>
<li>Hari besar nasional maupun keagamaan.</li>
<li>Festival budaya.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Teluk Belanga menjadi simbol jati diri masyarakat Melayu yang menjunjung tinggi sopan santun, kehormatan, serta pelestarian adat istiadat yang diwariskan dari generasi ke generasi.
</p>

`

},

"baju-kurung":{

title:"Baju Kurung",

image:"bkw.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Baju Kurung merupakan pakaian adat tradisional perempuan Melayu yang dikenal dengan desainnya yang longgar, sopan, dan anggun. Busana ini telah menjadi bagian dari budaya Melayu selama berabad-abad dan masih digunakan hingga sekarang dalam berbagai acara adat maupun kegiatan resmi. Baju Kurung biasanya dipadukan dengan kain songket, selendang, dan berbagai aksesori tradisional yang memperindah penampilan.
</p>

<h3> Ciri Khas</h3>

<ul>
<li>Baju longgar berlengan panjang.</li>
<li>Dipadukan dengan kain panjang atau songket.</li>
<li>Potongan sederhana namun elegan.</li>
<li>Mengutamakan kesopanan dalam berpakaian.</li>
<li>Memiliki motif dan warna khas budaya Melayu.</li>
</ul>

<h3> Filosofi</h3>

<p>
Baju Kurung melambangkan kelembutan, kesopanan, dan kehormatan perempuan Melayu. Bentuknya yang longgar mencerminkan penghormatan terhadap nilai adat dan ajaran agama yang menjadi pedoman dalam kehidupan masyarakat Melayu.
</p>

<h3> Penggunaan</h3>

<ul>
<li>Pernikahan adat.</li>
<li>Perayaan Hari Raya.</li>
<li>Acara resmi pemerintahan.</li>
<li>Festival budaya.</li>
<li>Penyambutan tamu.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Baju Kurung merupakan simbol keanggunan perempuan Melayu yang tetap mempertahankan kesopanan, keindahan, serta penghormatan terhadap tradisi di tengah perkembangan zaman.
</p>

`

},
// Galeri Budaya
"galeri-siak":{

title:"Istana Siak Sri Indrapura",

image:"is.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Istana Siak Sri Indrapura merupakan pusat pemerintahan Kesultanan Siak yang dibangun pada tahun 1889. Bangunan ini menjadi salah satu ikon sejarah Provinsi Riau dan memadukan arsitektur Melayu, Eropa, serta Timur Tengah.
</p>

<h3> Keunikan</h3>

<ul>
<li>Istana terbesar di Riau.</li>
<li>Menyimpan berbagai koleksi kerajaan.</li>
<li>Menjadi destinasi wisata sejarah.</li>
</ul>

`

},
"galeri-tanjak":{

title:"Tanjak Melayu",

image:"tm.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Tanjak Melayu merupakan penutup kepala tradisional yang dikenakan oleh kaum pria Melayu. Bentuk lipatannya memiliki makna tersendiri dan melambangkan kehormatan, kewibawaan, serta identitas masyarakat Melayu.
</p>

<h3> Filosofi</h3>

<p>
Setiap lipatan tanjak mencerminkan kebijaksanaan, keberanian, dan penghormatan terhadap adat istiadat Melayu.
</p>

<h3> Penggunaan</h3>

<ul>
<li>Upacara adat.</li>
<li>Pernikahan.</li>
<li>Penyambutan tamu.</li>
<li>Festival budaya.</li>
</ul>

`

},
"galeri-masjid":{

title:"Masjid Raya Pekanbaru",

image:"ma.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Masjid Raya Pekanbaru merupakan salah satu masjid tertua di Kota Pekanbaru yang menjadi simbol perkembangan Islam dan budaya Melayu di Provinsi Riau.
</p>

<h3> Nilai Sejarah</h3>

<p>
Selain sebagai tempat ibadah, masjid ini menjadi saksi perkembangan Kota Pekanbaru sejak masa awal berdirinya.
</p>

`

},
"galeri-ukiran":{

title:"Ukiran Khas Melayu",

image:"um.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Ukiran khas Melayu merupakan seni hias tradisional yang banyak ditemukan pada rumah adat, balai adat, masjid, hingga berbagai perabotan. Motif ukiran umumnya terinspirasi dari tumbuhan, bunga, daun, dan unsur alam yang melambangkan keharmonisan kehidupan masyarakat Melayu dengan alam sekitarnya.
</p>

<h3> Motif dan Makna</h3>

<ul>
<li>Motif pucuk rebung melambangkan pertumbuhan dan harapan.</li>
<li>Motif bunga melambangkan keindahan serta kelembutan.</li>
<li>Motif daun melambangkan kesejahteraan dan kehidupan.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Ukiran Melayu tidak hanya berfungsi sebagai hiasan, tetapi juga menjadi media penyampaian nilai-nilai kehidupan, etika, dan filosofi masyarakat Melayu yang diwariskan secara turun-temurun.
</p>

`

},
"galeri-gambus":{

title:"Alat Musik Gambus",

image:"gb.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Gambus merupakan alat musik petik tradisional yang berkembang dalam budaya Melayu. Musik gambus sering mengiringi pertunjukan seni, tari Zapin, hingga acara keagamaan dan adat. Suara gambus yang lembut memberikan nuansa khas dalam musik Melayu.
</p>

<h3>🎵 Sejarah</h3>

<p>
Alat musik ini diperkirakan masuk ke Nusantara melalui para pedagang dari Timur Tengah dan kemudian berkembang menjadi bagian penting dalam kesenian Melayu.
</p>

<h3> Nilai Budaya</h3>

<p>
Gambus menjadi simbol perpaduan budaya serta menunjukkan kekayaan seni musik Melayu yang terus dilestarikan hingga saat ini.
</p>

`

},

"galeri-balimau":{

title:"Tradisi Balimau Kasai",

image:"bks.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Balimau Kasai merupakan tradisi masyarakat Melayu Riau yang dilaksanakan menjelang datangnya bulan suci Ramadan. Tradisi ini dilakukan dengan membersihkan diri menggunakan air yang dicampur limau serta wewangian sebagai simbol penyucian lahir dan batin.
</p>

<h3> Pelaksanaan</h3>

<p>
Tradisi ini biasanya dilakukan satu hari sebelum bulan Ramadan bersama keluarga atau masyarakat di sungai maupun tempat pemandian.
</p>

<h3> Makna</h3>

<p>
Balimau Kasai melambangkan kesiapan spiritual masyarakat Melayu dalam menyambut bulan Ramadan dengan hati yang bersih dan penuh keikhlasan.
</p>

`

},
"galeri-pernikahan":{

title:"Pernikahan Adat Melayu",

image:"pm.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Pernikahan adat Melayu merupakan rangkaian upacara adat yang sarat dengan nilai budaya dan ajaran agama. Setiap tahapan memiliki makna sebagai bentuk penghormatan kepada kedua mempelai, keluarga, dan masyarakat.
</p>

<h3> Prosesi</h3>

<ul>
<li>Merisik.</li>
<li>Meminang.</li>
<li>Akad Nikah.</li>
<li>Tepuk Tepung Tawar.</li>
<li>Bersanding.</li>
</ul>

<h3> Nilai Budaya</h3>

<p>
Prosesi pernikahan adat Melayu mengajarkan pentingnya musyawarah, kekeluargaan, gotong royong, dan penghormatan terhadap adat istiadat.
</p>

`

},

"galeri-lampu":{

title:"Festival Lampu Colok",

image:"lc.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Festival Lampu Colok merupakan tradisi masyarakat Melayu yang dilaksanakan menjelang Hari Raya Idulfitri. Ribuan lampu minyak disusun menjadi berbagai bentuk kreatif sehingga menciptakan pemandangan yang indah pada malam hari.
</p>

<h3> Waktu Pelaksanaan</h3>

<p>
Festival ini biasanya berlangsung pada sepuluh malam terakhir bulan Ramadan hingga malam takbiran.
</p>

<h3> Nilai Budaya</h3>

<p>
Tradisi ini mempererat kebersamaan masyarakat sekaligus menjadi simbol suka cita dalam menyambut Hari Raya Idulfitri.
</p>

`

},
"galeri-tepung":{

title:"Tepung Tawar",

image:"tt.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Tepung Tawar merupakan upacara adat Melayu berupa pemberian doa dan restu kepada seseorang dengan menggunakan ramuan air, tepung, serta dedaunan tertentu. Tradisi ini masih dilestarikan dalam berbagai acara adat.
</p>

<h3> Digunakan Pada</h3>

<ul>
<li>Pernikahan.</li>
<li>Khitanan.</li>
<li>Naik rumah baru.</li>
<li>Peluncuran kapal.</li>
<li>Penyambutan tamu kehormatan.</li>
</ul>

<h3> Makna</h3>

<p>
Tepung Tawar melambangkan doa, keselamatan, keberkahan, dan harapan agar seseorang memperoleh kehidupan yang baik serta dijauhkan dari berbagai marabahaya.
</p>

`

},

"galeri-bakar":{

title:"Festival Bakar Tongkang",

image:"btk.jpg",

content:`

<h3> Deskripsi</h3>

<p>
Festival Bakar Tongkang merupakan tradisi budaya yang diselenggarakan setiap tahun di Kota Bagansiapiapi, Kabupaten Rokan Hilir. Tradisi ini berasal dari kisah para perantau Tionghoa yang membakar perahu sebagai simbol tidak kembali ke tanah asal dan memulai kehidupan baru.
</p>

<h3> Pelaksanaan</h3>

<p>
Festival ini dihadiri ribuan wisatawan dari dalam maupun luar negeri serta menjadi salah satu agenda wisata budaya terbesar di Provinsi Riau.
</p>

<h3> Nilai Budaya</h3>

<p>
Festival Bakar Tongkang menjadi simbol keberanian, persatuan, rasa syukur, serta menunjukkan keberagaman budaya yang hidup berdampingan di Provinsi Riau.
</p>

`

},
};

/* =====================================
      MODAL
===================================== */

const modal=document.getElementById("detailModal");
const modalTitle=document.getElementById("modal-title");
const modalImage=document.getElementById("modal-image");
const modalText=document.getElementById("modal-text");
const close=document.querySelector(".close");

document.querySelectorAll("[data-modal]").forEach(card=>{

card.addEventListener("click",()=>{

const id=card.dataset.modal;

const data=detailData[id];

if(!data) return;

modalTitle.innerHTML=data.title;

modalImage.src=data.image;

modalText.innerHTML=data.content;

modal.classList.add("active");

});

});

if(close){

close.onclick=()=>{

modal.classList.remove("active");

};

}

window.addEventListener("click",(e)=>{

if(e.target===modal){

modal.classList.remove("active");

}

});

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

modal.classList.remove("active");

}

});
document.querySelectorAll(".tradisi-card").forEach(card=>{

card.addEventListener("click",()=>{

const id=card.dataset.modal;

const data=detailData[id];

if(!data) return;

modalTitle.innerHTML=data.title;
modalImage.src=data.image;
modalText.innerHTML=data.content;

modal.classList.add("active");

});

});