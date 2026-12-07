export function buatIdUnik(prefix = "ID") {
    const waktu = Date.now().toString(36).toUpperCase();
    const angkaAcak = Math.random().toString(36).substring(2, 8).toUpperCase();

    return `${prefix}-${waktu}-${angkaAcak}`;
}

// Memastikan setiap data memiliki ID dan tidak ada ID yang duplikat.
export function pastikanIdUnik(data = [], field = "id", prefix = "ID") {
    const idTerpakai = new Set();

    return data.map((item) => {
        let id = item[field];

        if (id === undefined || id === null || id === "" || idTerpakai.has(String(id))) {
            id = buatIdUnik(prefix);

            while (idTerpakai.has(String(id))) {
                id = buatIdUnik(prefix);
            }
        }

        idTerpakai.add(String(id));

        return {
            ...item,
            [field]: id
        };
    });
}

export function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(Number(angka) || 0);
}

export function gambarUntukKategori(kategori) {
    if (kategori === "Galon") {
        return "/GALON.jpeg";
    }

    if (kategori === "Saringan") {
        return "/SARINGAN.jpeg";
    }

    if (kategori === "Tangki Air") {
        return "/TANGKIAIR.jpeg";
    }

    return "";
}

export function formatTanggal(tanggal) {
    if (!tanggal) {
        return "-";
    }

    const tanggalValid = new Date(tanggal);

    if (Number.isNaN(tanggalValid.getTime())) {
        return "-";
    }

    return tanggalValid.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

export function buatNomorPesanan(dataPesanan = []) {
    const nomorTerbesar = dataPesanan.reduce((terbesar, pesanan) => {
        const nomor = String(pesanan.orderId || pesanan.nomorPesanan || "");
        const cocok = nomor.match(/ORD-(\d+)/);

        if (!cocok) {
            return terbesar;
        }

        return Math.max(terbesar, Number(cocok[1]));
    }, 0);

    return `ORD-${String(nomorTerbesar + 1).padStart(4, "0")}`;
}