import { useState } from "react";

function ReviewProduk({
    reviewTarget,
    onSubmitReview,
    setHalamanAktif
}) {
    const [rating, setRating] = useState(0);
    const [komentar, setKomentar] = useState("");
    const [pesanError, setPesanError] = useState("");

    if (!reviewTarget) {
        return (
            <main className="pt-28 pb-10 px-6">
                <div className="max-w-md mx-auto text-center">
                    <p className="text-black">
                        Tidak ada produk yang dipilih untuk diberi ulasan.
                    </p>

                    <button
                        type="button"
                        className="btn btn-primary px-5 py-2 rounded-lg mt-4"
                        onClick={() => setHalamanAktif("riwayatPembelian")}
                    >
                        Kembali ke Riwayat Pembelian
                    </button>
                </div>
            </main>
        );
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (rating === 0) {
            setPesanError("Silakan pilih rating bintang.");
            return;
        }

        if (komentar.trim() === "") {
            setPesanError("Komentar tidak boleh kosong.");
            return;
        }

        setPesanError("");

        onSubmitReview({
            rating,
            komentar: komentar.trim()
        });
    }

    return (
        <main className="pt-28 pb-10 px-6">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl p-8">
                <h2 className="text-[1.5rem] font-bold text-[#171718] text-center mb-2">
                    Ulasan Produk
                </h2>

                <p className="text-center text-black leading-[1.6] mb-6">
                    {reviewTarget.productName}
                </p>

                <form onSubmit={handleSubmit}>
                    <label className="block font-semibold text-[#171718] mb-2 text-center">
                        Berikan Rating
                    </label>

                    <div className="flex justify-center gap-2 mb-4 text-[2rem]">
                        {[1, 2, 3, 4, 5].map((angka) => (
                            <button
                                key={angka}
                                type="button"
                                aria-label={`Beri ${angka} bintang`}
                                aria-pressed={rating === angka}
                                onClick={() => setRating(angka)}
                                className="cursor-pointer"
                                style={{
                                    color: angka <= rating ? "#f5b301" : "#d1d5db"
                                }}
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    <label className="block font-semibold text-[#171718] mb-2">
                        Komentar
                    </label>

                    <textarea
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                        rows="4"
                        placeholder="Tuliskan pengalaman Anda menggunakan produk ini"
                        value={komentar}
                        onChange={(event) => setKomentar(event.target.value)}
                    />

                    {pesanError && (
                        <p className="text-red-600 text-center text-sm mb-3">
                            {pesanError}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-full py-3 font-semibold transition duration-300"
                    >
                        Kirim Ulasan
                    </button>

                    <button
                        type="button"
                        className="w-full mt-3 py-2 text-[#002366] font-semibold"
                        onClick={() => setHalamanAktif("riwayatPembelian")}
                    >
                        Batal
                    </button>
                </form>
            </div>
        </main>
    );
}

export default ReviewProduk;