fungtion sambutUser(event){
    // Mencegah halaman web melakukan refresh otomatis saat from disubmit
    event.preventDefault();

    // Mengambil nilai dari from 'myfrom' dan input yang bernama 'nama'
    var namaUser = document.form["myform"]["nama"].value;

    // Menampilkan pop-up alert
    alert("Hallo" + namaUser + "selamat datang!");
    
    // Opsional: Mengosongkan form setelah disubmit
    document.forms["myform"].reset();
}