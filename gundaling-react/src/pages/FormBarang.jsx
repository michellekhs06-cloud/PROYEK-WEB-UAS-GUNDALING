import { useState, useEffect } from "react";
import { buatIdUnik } from "../utils/helpers.js";

function FormBarang({
    dataBarang,
    setDataBarang,
    barangEdit,
    setBarangEdit,
    modeForm,
    setModeForm,
    setHalamanAktif
}) {
    const formKosong = {
        namaBarang: "",
        kategori: "",
        merk: "",
        stok: "",
        harga: "",
        supplier: "",
        tanggal: ""
    };

    const [formData, setFormData] = useState(formKosong);

    useEffect(() => {
        if (modeForm === "edit" && barangEdit) {
            setFormData({
                namaBarang: barangEdit.namaBarang || "",
                kategori: barangEdit.kategori || "",
                merk: barangEdit.merk || "",
                stok: barangEdit.stok ?? "",
                harga: barangEdit.harga ?? "",
                supplier: barangEdit.supplier || "",
                tanggal: barangEdit.tanggal || ""
            });
        } else {
            setFormData(formKosong);
        }
    }, [barangEdit, modeForm]);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handleReset() {
        if (modeForm === "edit" && barangEdit) {
            setFormData({
                namaBarang: barangEdit.namaBarang || "",
                kategori: barangEdit.kategori || "",
                merk: barangEdit.merk || "",
                stok: barangEdit.stok ?? "",
                harga: barangEdit.harga ?? "",
                supplier: barangEdit.supplier || "",
                tanggal: barangEdit.tanggal || ""
            });
        } else {
            setFormData(formKosong);
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const namaBarang = formData.namaBarang.trim();
        const merk = formData.merk.trim();
        const supplier = formData.supplier.trim();
        const stok = Number(formData.stok);
        const harga = Number(formData.harga);

        if (
            !namaBarang ||
            !formData.kategori ||
            !merk ||
            formData.stok === "" ||
            formData.harga === "" ||
            !supplier ||
            !formData.tanggal
        ) {
            alert("Semua data harus diisi.");
            return;
        }

        if (
            !Number.isInteger(stok) ||
            stok < 0 ||
            !Number.isFinite(harga) ||
            harga < 0
        ) {
            alert("Stok harus berupa bilangan bulat dan harga tidak boleh negatif.");
            return;
        }

        if (modeForm === "edit" && barangEdit) {
            const dataBaru = dataBarang.map((item) =>
                String(item.id) === String(barangEdit.id)
                    ? {
                        ...item,
                        namaBarang,
                        kategori: formData.kategori,
                        merk,
                        stok,
                        harga,
                        supplier,
                        tanggal: formData.tanggal
                    }
                    : item
            );

            setDataBarang(dataBaru);

            alert("Data barang berhasil diperbarui.");
        } else {
            const barangBaru = {
                id: buatIdUnik("PRD"),
                namaBarang,
                kategori: formData.kategori,
                merk,
                stok,
                harga,
                supplier,
                tanggal: formData.tanggal
            };

            setDataBarang((prev) => [
                ...prev,
                barangBaru
            ]);

            alert("Data barang berhasil ditambahkan.");
        }

        setFormData(formKosong);
        setBarangEdit(null);
        setModeForm("tambah");
        setHalamanAktif("barang");
    }

    return (
        <section className="pt-10 pb-5 px-6">
            <div className="max-w-[900px] mx-auto px-6">
                <h2 className="text-[1.5rem] font-bold text-[#171718] mb-2">
                    {modeForm === "edit"
                        ? "Edit Data Barang"
                        : "Tambah Data Barang"}
                </h2>

                <p className="text-black leading-[1.6] mb-6">
                    {modeForm === "edit"
                        ? "Ubah informasi barang yang dipilih. ID produk tidak akan berubah."
                        : "Tambahkan informasi barang baru ke dalam sistem."}
                </p>

                <form
                    className="bg-white rounded-xl shadow-lg p-6"
                    onSubmit={handleSubmit}
                >
                    <fieldset className="border border-gray-300 rounded-xl p-6">
                        <legend className="text-lg font-bold px-2 text-[#171718]">
                            Informasi Barang
                        </legend>

                        {modeForm === "edit" && barangEdit && (
                            <div className="mb-5">
                                <label className="block font-semibold text-[#171718] mb-2">
                                    ID Produk
                                </label>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-gray-600"
                                    type="text"
                                    value={barangEdit.id}
                                    readOnly
                                />

                                <p className="text-sm text-gray-500 mt-1">
                                    ID produk tidak dapat diubah.
                                </p>
                            </div>
                        )}

                        <div className="flex flex-col mb-5">
                            <label className="font-semibold text-[#171718] mb-2">
                                Nama Barang
                            </label>

                            <input
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                type="text"
                                name="namaBarang"
                                value={formData.namaBarang}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col mb-5">
                                <label className="font-semibold text-[#171718] mb-2">
                                    Kategori
                                </label>

                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                    name="kategori"
                                    value={formData.kategori}
                                    onChange={handleChange}
                                >
                                    <option value="">-- Pilih Kategori --</option>
                                    <option value="Galon">Galon</option>
                                    <option value="Tangki Air">Tangki Air</option>
                                    <option value="Saringan">Saringan</option>
                                </select>
                            </div>

                            <div className="flex flex-col mb-5">
                                <label className="font-semibold text-[#171718] mb-2">
                                    Merek
                                </label>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                    type="text"
                                    name="merk"
                                    value={formData.merk}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col mb-5">
                                <label className="font-semibold text-[#171718] mb-2">
                                    Jumlah Stok
                                </label>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                    type="number"
                                    name="stok"
                                    min="0"
                                    step="1"
                                    value={formData.stok}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="flex flex-col mb-5">
                                <label className="font-semibold text-[#171718] mb-2">
                                    Harga
                                </label>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                    type="number"
                                    name="harga"
                                    min="0"
                                    step="1"
                                    value={formData.harga}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col mb-5">
                                <label className="font-semibold text-[#171718] mb-2">
                                    Pemasok
                                </label>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                    type="text"
                                    name="supplier"
                                    value={formData.supplier}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="flex flex-col mb-5">
                                <label className="font-semibold text-[#171718] mb-2">
                                    Tanggal Masuk
                                </label>

                                <input
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                                    type="date"
                                    name="tanggal"
                                    value={formData.tanggal}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-5 flex-wrap">
                            <button
                                type="submit"
                                className="btn btn-primary px-5 py-2 rounded-lg transition duration-300"
                            >
                                {modeForm === "edit" ? "Simpan Perubahan" : "Simpan"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline px-5 py-2 rounded-lg transition duration-300"
                                onClick={handleReset}
                            >
                                Atur Ulang
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline px-5 py-2 rounded-lg transition duration-300"
                                onClick={() => setHalamanAktif("barang")}
                            >
                                Kembali
                            </button>
                        </div>
                    </fieldset>
                </form>
            </div>
        </section>
    );
}

export default FormBarang;