
import { formatRupiah, formatTanggal } from "../utils/helpers.js";

function SuksesPembayaran({
    lastOrder,
    setHalamanAktif
}) {
    if (!lastOrder) {
        return (
            <main className="pt-28 pb-10 px-6">
                <div className="max-w-md mx-auto text-center">
                    <p className="text-black">
                        Tidak ada data pesanan.
                    </p>

                    <button
                        type="button"
                        className="btn btn-primary px-5 py-2 rounded-lg mt-4"
                        onClick={() => setHalamanAktif("dashboard")}
                    >
                        Kembali ke Halaman Utama
                    </button>
                </div>
            </main>
        );
    }

    const orderId = lastOrder.orderId ?? lastOrder.id;

    return (
        <main className="pt-28 pb-10 px-6">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl p-8 text-center">

                <div className="text-5xl text-green-600 mb-3">
                    ✓
                </div>

                <h2 className="text-[1.5rem] font-bold text-green-700 mb-3">
                    Pembayaran Berhasil!
                </h2>

                <p className="text-black mb-2">
                    Pesanan Anda berhasil dibuat.
                </p>

                <div className="bg-[#d2dbdb] border border-[#334155] rounded-lg p-4 my-5 text-left">

                    <h3 className="font-bold text-[#171718] mb-3">
                        Informasi Pesanan
                    </h3>

                    <p className="text-black mb-2">
                        <strong>Nomor Pesanan:</strong>{" "}
                        {lastOrder.nomorPesanan || "-"}
                    </p>

                    <p className="text-black mb-2">
                        <strong>ID Transaksi:</strong>{" "}
                        {orderId || "-"}
                    </p>

                    <p className="text-black mb-2">
                        <strong>Tanggal:</strong>{" "}
                        {formatTanggal(lastOrder.tanggal)}
                    </p>

                    <p className="text-black mb-2">
                        <strong>Metode Pembayaran:</strong>{" "}
                        {lastOrder.metodePembayaran}
                    </p>

                    <p className="text-black mb-2">
                        <strong>Status Pembayaran:</strong>{" "}
                        {lastOrder.statusPembayaran}
                    </p>

                    <p className="text-black font-bold mt-3">
                        Total Pembayaran: {formatRupiah(lastOrder.total)}
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        type="button"
                        className="btn btn-primary px-5 py-2 rounded-lg transition duration-300"
                        onClick={() => setHalamanAktif("riwayatPembelian")}
                    >
                        Lihat Riwayat Pembelian
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline px-5 py-2 rounded-lg transition duration-300"
                        onClick={() => setHalamanAktif("dashboard")}
                    >
                        Kembali ke Halaman Utama
                    </button>
                </div>
            </div>
        </main>
    );
}

export default SuksesPembayaran;
