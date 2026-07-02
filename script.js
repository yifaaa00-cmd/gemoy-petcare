document.getElementById("formPenitipan").onsubmit = function () {

    var pemilik = document.getElementById("pemilik").value;
    var hewan = document.getElementById("hewan").value;
    var jenis = document.getElementById("jenis").value;
    var masuk = document.getElementById("masuk").value;
    var keluar = document.getElementById("keluar").value;
    var hp = document.getElementById("hp").value;

    if (pemilik == "") {
        alert("Nama Pemilik harus diisi!");
        return false;
    }

    if (hewan == "") {
        alert("Nama Hewan harus diisi!");
        return false;
    }

    if (jenis == "") {
        alert("Silakan pilih jenis hewan!");
        return false;
    }

    if (masuk == "") {
        alert("Tanggal masuk harus diisi!");
        return false;
    }

    if (keluar == "") {
        alert("Tanggal keluar harus diisi!");
        return false;
    }

    if (hp == "") {
        alert("Nomor HP harus diisi!");
        return false;
    }

    alert("Data penitipan berhasil disimpan!");

    return true;
}