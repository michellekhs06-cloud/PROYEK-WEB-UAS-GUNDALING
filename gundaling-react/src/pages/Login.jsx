
import { useState } from "react";

function Login({
    modeForm,
    barangHapus,
    dataBarang,
    setDataBarang,
    setHalamanAktif,
    setBarangHapus,
    setModeForm,
    onClose
}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [pesanError, setPesanError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!username || !password) {
            setPesanError("Nama pengguna dan kata sandi harus diisi.");
            return;
        }

        if (username === "admin" && password === "12345") {
            sessionStorage.setItem("isAdmin", "true");

            if (modeForm === "delete" && barangHapus) {
                setDataBarang((prev) =>
                    prev.filter((item) => item.id !== barangHapus.id)
                );

                setBarangHapus(null);
                setModeForm("tambah");
            }

            setUsername("");
            setPassword("");
            setPesanError("");

            setHalamanAktif("barang");
        } else {
            setPesanError("Nama pengguna atau kata sandi salah.");
        }
    }

    return (
        <div
            className="fixed inset-0 z-[11000] flex items-center justify-center bg-black/60 px-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-md rounded-xl bg-white p-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-4 top-3 text-2xl text-gray-500 hover:text-black"
                    aria-label="Tutup"
                >
                    ×
                </button>

                <h2 className="mb-2 text-center text-2xl font-bold text-[#171718]">
                    Masuk Administrator
                </h2>

                <p className="mb-6 text-center text-gray-600">
                    Silakan masuk untuk mengelola data barang.
                </p>

                <form onSubmit={handleSubmit}>
                    <label className="mb-2 block font-semibold text-[#171718]">
                        Nama Pengguna
                    </label>

                    <input
                        className="mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                        type="text"
                        placeholder="Masukkan Nama Pengguna"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <label className="mb-2 block font-semibold text-[#171718]">
                        Kata Sandi
                    </label>

                    <input
                        className="mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#002366]"
                        type="password"
                        placeholder="Masukkan Kata Sandi"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {pesanError && (
                        <p className="mb-3 text-center text-sm text-red-600">
                            {pesanError}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-full py-3 font-semibold"
                    >
                        Masuk
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
