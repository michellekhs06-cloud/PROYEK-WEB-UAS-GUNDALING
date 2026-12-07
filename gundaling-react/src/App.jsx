
import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import MasterBarang from "./pages/MasterBarang.jsx";
import Login from "./pages/Login.jsx";
import FormBarang from "./pages/FormBarang.jsx";
import Mitra from "./pages/Mitra.jsx";

import DetailGalon from "./pages/Detailgalon.jsx";
import DetailSaringan from "./pages/DetailSaringan.jsx";
import DetailTangki from "./pages/DetailTangki.jsx";

import LoginCustomer from "./pages/LoginCustomer.jsx";
import RegisterCustomer from "./components/Registercustomer.jsx";

import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checout.jsx";
import SuksesPembayaran from "./components/SuksesPembayaran.jsx";
import RiwayatPembelian from "./components/RiwayatPembelian.jsx";
import ReviewProduk from "./components/ReviewProduk.jsx";

import {
    gambarUntukKategori,
    buatNomorPesanan,
    buatIdUnik,
    pastikanIdUnik
} from "./utils/helpers.js";

function ambilDataLocalStorage(key, nilaiAwal = []) {
    try {
        const data = localStorage.getItem(key);

        return data ? JSON.parse(data) : nilaiAwal;
    } catch (error) {
        console.error(`Gagal membaca ${key} dari Local Storage:`, error);
        return nilaiAwal;
    }
}

function App() {
    const dataAwal = [
        {
            id: 1,
            namaBarang: "Galon",
            kategori: "Galon",
            merk: "Aqua",
            stok: 20,
            harga: 50000,
            supplier: "PT Aqua",
            tanggal: "2026-07-01"
        },
        {
            id: 2,
            namaBarang: "Saringan",
            kategori: "Saringan",
            merk: "RO Filter",
            stok: 15,
            harga: 120000,
            supplier: "PT Filter",
            tanggal: "2026-07-02"
        },
        {
            id: 3,
            namaBarang: "Tangki Air",
            kategori: "Tangki Air",
            merk: "Penguin",
            stok: 8,
            harga: 800000,
            supplier: "PT Penguin",
            tanggal: "2026-07-03"
        }
    ];

    const [halamanAktif, setHalamanAktif] = useState("dashboard");

    // DATA PRODUK
    const [dataBarang, setDataBarang] = useState(() => {
        const data = ambilDataLocalStorage("dataBarang", null);

        if (!data) {
            return dataAwal;
        }

        return pastikanIdUnik(data, "id", "PRD");
    });

    const [barangEdit, setBarangEdit] = useState(null);
    const [modeForm, setModeForm] = useState("tambah");
    const [barangHapus, setBarangHapus] = useState(null);

    // DATA CUSTOMER
    const [dataCustomer, setDataCustomer] = useState(() => {
        const data = ambilDataLocalStorage("dataCustomer", []);

        const dataDenganCustomerId = data.map((customer) => ({
            ...customer,
            customerId:
                customer.customerId ||
                customer.id ||
                buatIdUnik("CUS")
        }));

        return pastikanIdUnik(
            dataDenganCustomerId,
            "customerId",
            "CUS"
        );
    });

    const [currentCustomer, setCurrentCustomer] = useState(() => {
        const customer = ambilDataLocalStorage("currentCustomer", null);

        if (!customer) {
            return null;
        }

        return {
            ...customer,
            customerId:
                customer.customerId ||
                customer.id ||
                buatIdUnik("CUS")
        };
    });

    // DATA KERANJANG
    const [cart, setCart] = useState(() => {
        return ambilDataLocalStorage("cart", []);
    });

    // DATA PESANAN
    const [dataPesanan, setDataPesanan] = useState(() => {
        const data = ambilDataLocalStorage("dataPesanan", []);

        const dataDenganOrderId = data.map((pesanan) => ({
            ...pesanan,
            orderId: pesanan.orderId || buatIdUnik("ORD"),
            customerId:
                pesanan.customerId ||
                pesanan.customer?.customerId ||
                pesanan.customer?.id ||
                ""
        }));

        return pastikanIdUnik(
            dataDenganOrderId,
            "orderId",
            "ORD"
        );
    });

    // DATA REVIEW
    const [dataReview, setDataReview] = useState(() => {
        return ambilDataLocalStorage("dataReview", []);
    });

    // DATA SEMENTARA
    const [produkDipesan, setProdukDipesan] = useState(null);
    const [lastOrder, setLastOrder] = useState(null);
    const [reviewTarget, setReviewTarget] = useState(null);

    // SIMPAN DATA KE LOCAL STORAGE
    useEffect(() => {
        localStorage.setItem("dataBarang", JSON.stringify(dataBarang));
    }, [dataBarang]);

    useEffect(() => {
        localStorage.setItem("dataCustomer", JSON.stringify(dataCustomer));
    }, [dataCustomer]);

    useEffect(() => {
        if (currentCustomer) {
            localStorage.setItem(
                "currentCustomer",
                JSON.stringify(currentCustomer)
            );
        } else {
            localStorage.removeItem("currentCustomer");
        }
    }, [currentCustomer]);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem("dataPesanan", JSON.stringify(dataPesanan));
    }, [dataPesanan]);

    useEffect(() => {
        localStorage.setItem("dataReview", JSON.stringify(dataReview));
    }, [dataReview]);

    // MENAMBAHKAN PRODUK KE KERANJANG
    function tambahKeKeranjang(product, qty = 1) {
        if (!product || Number(product.stok) <= 0) {
            alert("Stok produk sedang habis.");
            return;
        }

        setCart((prev) => {
            const ada = prev.find(
                (item) => String(item.productId) === String(product.id)
            );

            if (ada) {
                const qtyBaru = Math.min(
                    Number(ada.qty) + qty,
                    Number(product.stok)
                );

                return prev.map((item) =>
                    String(item.productId) === String(product.id)
                        ? { ...item, qty: qtyBaru }
                        : item
                );
            }

            return [
                ...prev,
                {
                    productId: product.id,
                    namaBarang: product.namaBarang,
                    harga: product.harga,
                    gambar: gambarUntukKategori(product.kategori),
                    qty: Math.min(qty, Number(product.stok))
                }
            ];
        });
    }

    // PROSES PESAN SEKARANG
    function handlePesanSekarang(product) {
        if (!product || Number(product.stok) <= 0) {
            alert("Stok produk sedang habis.");
            return;
        }

        if (!currentCustomer) {
            setProdukDipesan(product);
            setHalamanAktif("loginCustomer");
            return;
        }

        tambahKeKeranjang(product, 1);
        setHalamanAktif("cart");
    }

    // LOGIN ATAU REGISTRASI BERHASIL
    function handleLoginBerhasil(customer) {
        // Hapus status administrator ketika pelanggan masuk.
        sessionStorage.removeItem("isAdmin");

        const customerId =
            customer.customerId ||
            customer.id ||
            buatIdUnik("CUS");

        const customerAktif = {
            ...customer,
            customerId
        };

        setCurrentCustomer(customerAktif);

        if (produkDipesan) {
            tambahKeKeranjang(produkDipesan, 1);
            setProdukDipesan(null);
            setHalamanAktif("cart");
        } else {
            setHalamanAktif("dashboard");
        }
    }

    // LOGOUT CUSTOMER
    function handleLogoutCustomer() {
        setCurrentCustomer(null);
        sessionStorage.removeItem("isAdmin");
        setHalamanAktif("dashboard");
    }

    // MENGUBAH JUMLAH PRODUK DI KERANJANG
    function handleUbahQtyKeranjang(productId, qtyBaru) {
        const barang = dataBarang.find(
            (item) => String(item.id) === String(productId)
        );

        if (!barang) {
            alert("Produk tidak ditemukan.");
            return;
        }

        const stokMax = Number(barang.stok);
        const qtyValid = Math.max(
            1,
            Math.min(Number(qtyBaru), stokMax)
        );

        setCart((prev) =>
            prev.map((item) =>
                String(item.productId) === String(productId)
                    ? { ...item, qty: qtyValid }
                    : item
            )
        );
    }

    // MENGHAPUS PRODUK DARI KERANJANG
    function handleHapusItemKeranjang(productId) {
        setCart((prev) =>
            prev.filter(
                (item) => String(item.productId) !== String(productId)
            )
        );
    }

    // PROSES CHECKOUT DAN PEMBAYARAN
    function handleBayarSekarang(alamat, metodePembayaran) {
        if (!currentCustomer) {
            alert("Silakan masuk terlebih dahulu.");
            setHalamanAktif("loginCustomer");
            return;
        }

        if (cart.length === 0) {
            alert("Keranjang masih kosong.");
            setHalamanAktif("cart");
            return;
        }

        const stokTidakCukup = cart.some((item) => {
            const barang = dataBarang.find(
                (produk) =>
                    String(produk.id) === String(item.productId)
            );

            return !barang || Number(item.qty) > Number(barang.stok);
        });

        if (stokTidakCukup) {
            alert("Jumlah produk melebihi stok yang tersedia.");
            return;
        }

        const customerBaru = {
            ...currentCustomer,
            alamat
        };

        setCurrentCustomer(customerBaru);

        setDataCustomer((prev) =>
            prev.map((customer) =>
                customer.customerId === customerBaru.customerId
                    ? { ...customer, alamat }
                    : customer
            )
        );

        const subtotal = cart.reduce(
            (sum, item) =>
                sum + Number(item.harga) * Number(item.qty),
            0
        );

        const ongkir = cart.length > 0 ? 10000 : 0;
        const total = subtotal + ongkir;

        const pesananBaru = {
            orderId: buatIdUnik("ORD"),
            nomorPesanan: buatNomorPesanan(dataPesanan),
            customerId: customerBaru.customerId,
            customerName: customerBaru.nama,
            noHP: customerBaru.noHP,
            alamat,
            items: cart.map((item) => ({
                productId: item.productId,
                namaBarang: item.namaBarang,
                harga: item.harga,
                qty: item.qty,
                subtotal: Number(item.harga) * Number(item.qty)
            })),
            subtotal,
            ongkir,
            total,
            metodePembayaran,
            statusPembayaran: "Berhasil",
            statusPenerimaan: "Belum Diterima",
            tanggal: new Date().toISOString()
        };

        setDataPesanan((prev) => [...prev, pesananBaru]);

        // STOK PRODUK BERKURANG SESUAI JUMLAH PEMBELIAN
        setDataBarang((prev) =>
            prev.map((barang) => {
                const dibeli = cart.find(
                    (item) =>
                        String(item.productId) === String(barang.id)
                );

                if (dibeli) {
                    return {
                        ...barang,
                        stok: Number(barang.stok) - Number(dibeli.qty)
                    };
                }

                return barang;
            })
        );

        setCart([]);
        setLastOrder(pesananBaru);
        setHalamanAktif("suksesPembayaran");
    }

    // KONFIRMASI PESANAN SUDAH DITERIMA
    function handleKonfirmasiTerima(orderId) {
        setDataPesanan((prev) =>
            prev.map((pesanan) =>
                pesanan.orderId === orderId
                    ? {
                        ...pesanan,
                        statusPenerimaan: "Sudah Diterima"
                    }
                    : pesanan
            )
        );
    }

    // MEMBUKA FORM REVIEW
    function handleBukaReview(orderId, productId, productName) {
        setReviewTarget({
            orderId,
            productId,
            productName
        });

        setHalamanAktif("reviewProduk");
    }

    // MENYIMPAN REVIEW
    function handleSubmitReview({ rating, komentar }) {
        if (!currentCustomer || !reviewTarget) {
            return;
        }

        const sudahAda = dataReview.some(
            (review) =>
                review.orderId === reviewTarget.orderId &&
                String(review.productId) === String(reviewTarget.productId) &&
                review.customerId === currentCustomer.customerId
        );

        if (sudahAda) {
            alert("Anda sudah memberikan ulasan untuk produk ini pada pesanan ini.");
            return;
        }

        const reviewBaru = {
            id: buatIdUnik("REV"),
            productId: reviewTarget.productId,
            productName: reviewTarget.productName,
            customerId: currentCustomer.customerId,
            customerName: currentCustomer.nama,
            orderId: reviewTarget.orderId,
            rating,
            komentar,
            tanggal: new Date().toISOString()
        };

        setDataReview((prev) => [...prev, reviewBaru]);

        setReviewTarget(null);

        alert("Ulasan berhasil dikirim.");
        setHalamanAktif("riwayatPembelian");
    }

    // MEMBUKA KERANJANG
    function bukaKeranjang() {
        if (!currentCustomer) {
            setHalamanAktif("loginCustomer");
            return;
        }

        setHalamanAktif("cart");
    }

    // MEMBUKA RIWAYAT PEMBELIAN
    function bukaRiwayat() {
        if (!currentCustomer) {
            setHalamanAktif("loginCustomer");
            return;
        }

        setHalamanAktif("riwayatPembelian");
    }

    return (
        <>
            <Navbar
                halamanAktif={halamanAktif}
                setHalamanAktif={setHalamanAktif}
                currentCustomer={currentCustomer}
                jumlahKeranjang={cart.reduce(
                    (sum, item) => sum + Number(item.qty),
                    0
                )}
                onBukaKeranjang={bukaKeranjang}
                onBukaRiwayat={bukaRiwayat}
                onLogoutCustomer={handleLogoutCustomer}
                onBukaLoginAdmin={() => setHalamanAktif("login")}
            />

            {halamanAktif === "dashboard" && (
                <Dashboard
                    judul="Pusat Grosir Depot Air Minum Gundaling"
                />
            )}

            {halamanAktif === "barang" && (
                <MasterBarang
                    dataBarang={dataBarang}
                    setHalamanAktif={setHalamanAktif}
                    setBarangEdit={setBarangEdit}
                    setBarangHapus={setBarangHapus}
                    setModeForm={setModeForm}
                />
            )}

            {halamanAktif === "login" && (
                <Login
                    modeForm={modeForm}
                    barangHapus={barangHapus}
                    dataBarang={dataBarang}
                    setDataBarang={setDataBarang}
                    setHalamanAktif={setHalamanAktif}
                    setBarangHapus={setBarangHapus}
                    setModeForm={setModeForm}
                    onClose={() => setHalamanAktif("dashboard")}
                />
            )}

            {halamanAktif === "formBarang" && (
                sessionStorage.getItem("isAdmin") === "true" ? (
                    <FormBarang
                        dataBarang={dataBarang}
                        setDataBarang={setDataBarang}
                        barangEdit={barangEdit}
                        setBarangEdit={setBarangEdit}
                        modeForm={modeForm}
                        setModeForm={setModeForm}
                        setHalamanAktif={setHalamanAktif}
                    />
                ) : (
                    <div className="p-10 text-center">
                        <h2 className="text-xl font-bold text-red-600">
                            Akses Ditolak
                        </h2>
                        <p className="mt-2">
                            Hanya administrator yang dapat mengelola data barang.
                        </p>
                        <button
                            className="btn btn-primary mt-4 px-5 py-2"
                            onClick={() => setHalamanAktif("dashboard")}
                        >
                            Kembali
                        </button>
                    </div>
                )
            )}

            {halamanAktif === "mitra" && <Mitra />}

            {halamanAktif === "detailGalon" && (
                <DetailGalon
                    dataBarang={dataBarang}
                    setHalamanAktif={setHalamanAktif}
                    dataReview={dataReview}
                    onPesanSekarang={handlePesanSekarang}
                />
            )}

            {halamanAktif === "detailSaringan" && (
                <DetailSaringan
                    dataBarang={dataBarang}
                    setHalamanAktif={setHalamanAktif}
                    dataReview={dataReview}
                    onPesanSekarang={handlePesanSekarang}
                />
            )}

            {halamanAktif === "detailTangki" && (
                <DetailTangki
                    dataBarang={dataBarang}
                    setHalamanAktif={setHalamanAktif}
                    dataReview={dataReview}
                    onPesanSekarang={handlePesanSekarang}
                />
            )}

            {halamanAktif === "loginCustomer" && (
                <LoginCustomer
                    dataCustomer={dataCustomer}
                    onLoginBerhasil={handleLoginBerhasil}
                    setHalamanAktif={setHalamanAktif}
                />
            )}

            {halamanAktif === "registerCustomer" && (
                <RegisterCustomer
                    dataCustomer={dataCustomer}
                    setDataCustomer={setDataCustomer}
                    onRegisterBerhasil={handleLoginBerhasil}
                    setHalamanAktif={setHalamanAktif}
                />
            )}

            {halamanAktif === "cart" && (
                currentCustomer ? (
                    <Cart
                        cart={cart}
                        dataBarang={dataBarang}
                        onUbahQty={handleUbahQtyKeranjang}
                        onHapusItem={handleHapusItemKeranjang}
                        setHalamanAktif={setHalamanAktif}
                    />
                ) : (
                    <LoginCustomer
                        dataCustomer={dataCustomer}
                        onLoginBerhasil={handleLoginBerhasil}
                        setHalamanAktif={setHalamanAktif}
                    />
                )
            )}

            {halamanAktif === "checkout" && (
                currentCustomer ? (
                    <Checkout
                        currentCustomer={currentCustomer}
                        cart={cart}
                        onBayarSekarang={handleBayarSekarang}
                        setHalamanAktif={setHalamanAktif}
                    />
                ) : (
                    <LoginCustomer
                        dataCustomer={dataCustomer}
                        onLoginBerhasil={handleLoginBerhasil}
                        setHalamanAktif={setHalamanAktif}
                    />
                )
            )}

            {halamanAktif === "suksesPembayaran" && (
                <SuksesPembayaran
                    lastOrder={lastOrder}
                    setHalamanAktif={setHalamanAktif}
                />
            )}

            {halamanAktif === "riwayatPembelian" && (
                currentCustomer ? (
                    <RiwayatPembelian
                        currentCustomer={currentCustomer}
                        dataPesanan={dataPesanan}
                        dataReview={dataReview}
                        onKonfirmasiTerima={handleKonfirmasiTerima}
                        onBukaReview={handleBukaReview}
                        setHalamanAktif={setHalamanAktif}
                    />
                ) : (
                    <LoginCustomer
                        dataCustomer={dataCustomer}
                        onLoginBerhasil={handleLoginBerhasil}
                        setHalamanAktif={setHalamanAktif}
                    />
                )
            )}

            {halamanAktif === "reviewProduk" && (
                currentCustomer ? (
                    <ReviewProduk
                        reviewTarget={reviewTarget}
                        onSubmitReview={handleSubmitReview}
                        setHalamanAktif={setHalamanAktif}
                    />
                ) : (
                    <LoginCustomer
                        dataCustomer={dataCustomer}
                        onLoginBerhasil={handleLoginBerhasil}
                        setHalamanAktif={setHalamanAktif}
                    />
                )
            )}

            <Footer />
        </>
    );
}

export default App;
