function beliTiket(){

    let nama = document.getElementById("nama").value;

    let jenis  = document.getElementById("jenis");
    let harga = jenis.value
    let jenisTiket = jenis.options[jenis.selectedIndex].text;

    let hari = document.getElementById("hari").value;

    let jumlah = document.getElementById("jumlah").value;

    if(hari == "weekend"){
        harga = harga * 1.2;
    }

    let total = harga * jumlah;

    document.getElementById("hasil").innerHTML =
    '<div class="tiket">' +
    '<img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e">'+
    
    '<div class="tiket-header">' +
    '<h2>E-tiket Digital</h2>' +
    '</div>' +

    '< class="tiket-body">' +
    '<p><b>Nama :</b> '+nama+'</p>' +
    '<p><b>Jenis :</b> '+jenisTiket+'</p>' +
    '<p><b>Hari :</b> '+hari+'</p>' +
    '<p><b>Jumlah Tiket :</b> '+jumlah+'</p>' +
    '<p><b>Total :</b> Rp '+Math.floor(total)+'</p>' +

    '</div>';
}