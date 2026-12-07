function MasterBarang({
    dataBarang,
    setHalamanAktif,
    setBarangEdit,
    setBarangHapus,
    setModeForm
}) {
    const isAdmin = sessionStorage.getItem("isAdmin") === "true";

    return (
        <main>
            <section className="pt-10 pb-5 px-6">
                <div className="max-w-[1200px] mx-auto px-6">
                    <h2 className="text-[1.5rem] font-bold text-[#171718] mb-2">
                        Produk
                    </h2>

                    <p className="text-black leading-[1.6] mb-4">
                        Selamat datang! Temukan berbagai produk berkualitas
                        dengan harga terbaik hanya di sini.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <article className="bg-[#d2dbdb] border border-[#334155] rounded-lg p-4 mb-3 transition-all duration-300">
                            <h3 className="text-[1.1rem] font-bold text-[#171718] mb-1">
                                Galon
                            </h3>

                            <img
                                src="/GALON.jpeg"
                                alt="Produk galon"
                                className="w-full max-w-[180px] h-[290px] object-cover rounded-md my-[5px]"
                            />

                            <div className="mt-auto text-left">
                                <button
                                    type="button"
                                    className="btn btn-outline px-5 py-2 rounded-lg transition duration-300 hover:scale-105"
                                    onClick={() => setHalamanAktif("detailGalon")}
                                >
                                    Selengkapnya
                                </button>
                            </div>
                        </article>

                        <article className="bg-[#d2dbdb] border border-[#334155] rounded-lg p-4 mb-3 transition duration-300">
                            <h3 className="text-[1.1rem] font-bold text-[#171718] mb-1">
                                Saringan
                            </h3>

                            <img
                                src="/SARINGAN.jpeg"
                                alt="Produk saringan"
                                className="w-full max-w-[180px] h-[290px] object-cover rounded-md my-[5px]"
                            />

                            <div className="mt-auto text-left">
                                <button
                                    type="button"
                                    className="btn btn-outline px-5 py-2 rounded-lg transition duration-300 hover:scale-105"
                                    onClick={() => setHalamanAktif("detailSaringan")}
                                >
                                    Selengkapnya
                                </button>
                            </div>
                        </article>

                        <article className="bg-[#d2dbdb] border border-[#334155] rounded-lg p-4 mb-3 transition-all duration-300">
                            <h3 className="text-[1.1rem] font-bold text-[#171718] mb-1">
                                Tangki Air
                            </h3>

                            <img
                                src="/TANGKIAIR.jpeg"
                                alt="Produk tangki air"
                                className="w-full max-w-[180px] h-[290px] object-cover rounded-md my-[5px]"
                            />

                            <div className="mt-auto text-left">
                                <button
                                    type="button"
                                    className="btn btn-outline px-5 py-2 rounded-lg transition duration-300 hover:scale-105"
                                    onClick={() => setHalamanAktif("detailTangki")}
                                >
                                    Selengkapnya
                                </button>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {isAdmin && (
                <section className="py-5 px-6">
                    <div className="max-w-[1200px] mx-auto px-6">
                        <h2 className="text-[1.5rem] font-bold text-[#171718] mb-2">
                            Data Stok Barang
                        </h2>

                        <p className="text-black leading-[1.6] mb-4">
                            Data stok barang yang telah tersimpan dalam sistem.
                        </p>

                        <div className="flex justify-start my-5">
                            <button
                                type="button"
                                className="btn btn-primary px-5 py-2 rounded-lg transition duration-300"
                                onClick={() => {
                                    setModeForm("tambah");
                                    setBarangEdit(null);
                                    setHalamanAktif("formBarang");
                                }}
                            >
                                Tambah Barang
                            </button>
                        </div>

                        <div className="w-full overflow-x-auto">
                            <table className="w-full min-w-[1100px] border-collapse">
                                <thead className="bg-[#002366] text-white">
                                    <tr className="bg-[#002366] text-white">
                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            No
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            ID Produk
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Nama Barang
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Kategori
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Merek
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Stok
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Harga
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Pemasok
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Tanggal Masuk
                                        </th>

                                        <th className="px-[10px] py-[10px] text-center bg-[#002366] text-white border border-gray-300">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="bg-white text-[#171718]">
                                    {dataBarang.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="10"
                                                className="px-4 py-6 text-center text-gray-600"
                                            >
                                                Belum ada data barang.
                                            </td>
                                        </tr>
                                    ) : (
                                        dataBarang.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className="border-b border-gray-300 hover:bg-gray-50"
                                            >
                                                <td className="px-[10px] py-[10px] text-center">
                                                    {index + 1}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-center font-medium">
                                                    {item.id}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-left">
                                                    {item.namaBarang}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-left">
                                                    {item.kategori}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-left">
                                                    {item.merk}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-center">
                                                    {item.stok}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-right">
                                                    Rp {Number(item.harga).toLocaleString("id-ID")}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-left">
                                                    {item.supplier}
                                                </td>

                                                <td className="px-[10px] py-[10px] text-center">
                                                    {item.tanggal}
                                                </td>

                                                <td className="px-[10px] py-[10px]">
                                                    <div className="flex justify-center gap-2">
                                                        <button
                                                            type="button"
                                                            className="btn btn-primary px-5 py-2 rounded-lg transition duration-300"
                                                            onClick={() => {
                                                                setBarangEdit(item);
                                                                setModeForm("edit");
                                                                setHalamanAktif("formBarang");
                                                            }}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="btn btn-outline px-5 py-2 rounded-lg transition duration-300"
                                                            onClick={() => {
                                                                setBarangHapus(item);
                                                                setModeForm("delete");
                                                                setHalamanAktif("login");
                                                            }}
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}

export default MasterBarang;