# 📖 ManwhaR — Aplikasi Membaca Manhwa Android

> Ujian Praktikum Mobile Computing · Semester Genap 2025-2026

Aplikasi Android berbasis **Kotlin** yang menampilkan daftar manhwa secara real-time dari **MangaDex API**, dilengkapi fitur pencarian, browsing, dan bookmark menggunakan **Room Database** untuk penyimpanan lokal.

---

## 👥 Anggota Tim & Pembagian Tugas

| No | Nama | NIM | Peran | Tanggung Jawab |
|----|------|-----|-------|----------------|
| 1 | **Audri Dudik Nuriman** | 0923040081 | Frontend & API Specialist | Desain seluruh UI/UX + integrasi Retrofit ke MangaDex API (Fitur 1) |
| 2 | **Revaldo Achmad Baihaqi Putra Syamyuan** | 0923040083 | Backend & Database Specialist | Manajemen Room Database + fitur Favorit/Bookmark (Fitur 2 & Fitur 3) |

> Bukti kontribusi masing-masing anggota dapat dilihat pada **history commit** di repositori GitHub.

---

## 📌 Deskripsi Aplikasi

**ManwhaR** adalah aplikasi Android untuk membaca manhwa yang mengonsumsi **MangaDex Public API** secara real-time menggunakan **Retrofit**. Pengguna dapat menjelajahi daftar manhwa populer, mencari judul tertentu, serta menyimpan manhwa favorit ke dalam daftar bookmark yang tersimpan secara lokal menggunakan **Room Database**.

---

## 🔌 API yang Digunakan

Semua data bersumber dari **[MangaDex API](https://api.mangadex.org)** — API publik resmi, gratis, dan tanpa API key.

| No | Endpoint | Keterangan |
|----|----------|------------|
| 1 | `GET /manga` | Browse & list manhwa populer |
| 2 | `GET /manga?title={query}` | Pencarian manhwa berdasarkan judul |
| 3 | `GET /manga/{id}` | Detail lengkap manhwa |
| 4 | `GET /manga/{id}/feed` | Daftar chapter manhwa |
| 5 | `GET /at-home/server/{chapterId}` | Gambar halaman per chapter |

- ✅ Gratis, tanpa API key
- ✅ Format JSON, mudah diintegrasikan
- ✅ Disediakan resmi oleh MangaDex

---

## ✨ Fitur Utama yang Didemokan

### Fitur 1 — Browse & List Manhwa
**File:** `app/src/main/java/com/.../ui/home/HomeFragment.kt`  
**Dikerjakan oleh:** Anggota 1 (Frontend & API Specialist)

- Mengambil daftar manhwa populer dari endpoint `GET /manga` menggunakan **Retrofit**
- Menampilkan judul, cover image, genre/tag, rating, dan status publikasi
- RecyclerView dengan CardView untuk tampilan daftar yang responsif
- Pull-to-refresh untuk memperbarui data
- Navigasi ke halaman Detail Manhwa
- Error handling: timeout, koneksi gagal, response kosong

**Alur demo Anggota 1:** Menjelaskan desain UI (layout kartu manhwa, cover loader dengan Glide/Coil) dan mekanisme penarikan data dari MangaDex API menggunakan Retrofit beserta penanganan error-nya.

---

### Fitur 2 — Search Manhwa
**File:** `app/src/main/java/com/.../ui/search/SearchFragment.kt`  
**Dikerjakan oleh:** Anggota 1 (Frontend & API Specialist)

- Pencarian real-time berdasarkan judul manhwa ke endpoint `GET /manga?title={query}`
- Retrofit dengan OkHttp Interceptor untuk logging request/response
- Debounce pada SearchView agar tidak membanjiri API dengan request
- Filter berdasarkan status (Ongoing / Completed / Hiatus)
- Tampilan hasil pencarian dengan RecyclerView

**Alur demo Anggota 1:** Menjelaskan implementasi Retrofit instance, mekanisme parsing JSON response dari MangaDex, serta implementasi debounce dan filter secara lokal.

---

### Fitur 3 — Favorit / Bookmark Manhwa (Room Database)
**File:** `app/src/main/java/com/.../ui/favorite/FavoriteFragment.kt`, `app/src/main/java/com/.../data/local/`  
**Dikerjakan oleh:** Anggota 2 (Backend & Database Specialist)

- **Room Database** untuk menyimpan manhwa favorit secara lokal (offline-first)
- Entity `ManhwaEntity` dengan field: id, title, coverUrl, description, status
- DAO dengan operasi: `insert`, `delete`, `getAll`, `getById`
- Tombol ❤️ favorit di halaman Detail terintegrasi dengan Room
- Daftar bookmark tampil di tab Favorit dengan data persisten
- Hapus dari favorit dengan swipe-to-delete atau tombol hapus

**Alur demo Anggota 2:** Menjelaskan konfigurasi Room Database (Entity, DAO, Database class), arsitektur Repository Pattern, manajemen state dengan ViewModel + LiveData, serta integrasi antara UI dan local database.

---

## 🏛️ Arsitektur Proyek

```
ManwhaR/
├── app/
│   └── src/main/
│       ├── java/com/audri/manwhar/
│       │   ├── data/
│       │   │   ├── api/
│       │   │   │   ├── MangaDexService.kt        # Retrofit API interface (Anggota 1)
│       │   │   │   └── RetrofitInstance.kt        # Retrofit + OkHttp setup (Anggota 1)
│       │   │   ├── local/
│       │   │   │   ├── ManhwaDao.kt               # Room DAO (Anggota 2)
│       │   │   │   ├── ManhwaEntity.kt            # Room Entity (Anggota 2)
│       │   │   │   └── ManhwaDatabase.kt          # Room Database (Anggota 2)
│       │   │   ├── model/
│       │   │   │   ├── Manhwa.kt                  # Data class response API
│       │   │   │   └── Chapter.kt                 # Data class chapter
│       │   │   └── repository/
│       │   │       └── ManhwaRepository.kt        # Repository Pattern (Anggota 2)
│       │   ├── ui/
│       │   │   ├── home/
│       │   │   │   ├── HomeFragment.kt            # Fitur 1 — Browse (Anggota 1)
│       │   │   │   └── HomeViewModel.kt
│       │   │   ├── search/
│       │   │   │   ├── SearchFragment.kt          # Fitur 2 — Search (Anggota 1)
│       │   │   │   └── SearchViewModel.kt
│       │   │   ├── detail/
│       │   │   │   └── DetailFragment.kt          # Detail & tombol favorit (Anggota 1)
│       │   │   └── favorite/
│       │   │       ├── FavoriteFragment.kt        # Fitur 3 — Favorit (Anggota 2)
│       │   │       └── FavoriteViewModel.kt
│       │   └── MainActivity.kt                    # Entry point + BottomNav
│       └── res/
│           ├── layout/                            # XML layout files
│           ├── drawable/                          # Icon & asset
│           └── navigation/
│               └── nav_graph.xml                  # Navigation Component
├── build.gradle
└── README.md
```

---

## 📦 Library & Dependency

| Library | Versi | Fungsi | Dikerjakan |
|---------|-------|--------|------------|
| `retrofit2` | `^2.9.0` | HTTP request ke MangaDex API (wajib) | Anggota 1 |
| `okhttp3` | `^4.12.0` | Logging interceptor & network layer | Anggota 1 |
| `glide` / `coil` | `^4.16.0` | Load & cache cover image manhwa | Anggota 1 |
| `room` | `^2.6.1` | Local database untuk bookmark (wajib) | Anggota 2 |
| `lifecycle-viewmodel` | `^2.7.0` | ViewModel + LiveData (MVVM) | Anggota 2 |
| `navigation-fragment` | `^2.7.7` | Navigation Component + BottomNav | Anggota 2 |
| `coroutines` | `^1.7.3` | Async API call & database operation | Keduanya |

---

## ⚙️ Setup & Cara Menjalankan

```bash
# 1. Clone repositori
git clone https://github.com/Audri25/ManwhaR.git
cd ManwhaR

# 2. Buka di Android Studio
# File > Open > pilih folder ManwhaR

# 3. Sync Gradle
# Klik "Sync Now" yang muncul di banner atas, atau:
# Build > Sync Project with Gradle Files

# 4. Jalankan aplikasi
# Tekan tombol ▶ Run, atau Shift+F10
# Pilih emulator atau device fisik (minimal API 24)
```

### Prasyarat

- Android Studio **Hedgehog** (2023.1.1) atau lebih baru
- JDK 17
- Android SDK minimum **API 24** (Android 7.0 Nougat)
- Koneksi internet (untuk mengambil data dari MangaDex API)
- **Tidak perlu API key** — MangaDex API bersifat publik

---

## 🗄️ Konfigurasi Room Database

Room Database dikonfigurasi di `ManhwaDatabase.kt`:

```kotlin
@Database(entities = [ManhwaEntity::class], version = 1, exportSchema = false)
abstract class ManhwaDatabase : RoomDatabase() {
    abstract fun manhwaDao(): ManhwaDao

    companion object {
        @Volatile private var INSTANCE: ManhwaDatabase? = null

        fun getDatabase(context: Context): ManhwaDatabase {
            return INSTANCE ?: synchronized(this) {
                Room.databaseBuilder(
                    context.applicationContext,
                    ManhwaDatabase::class.java,
                    "manhwa_database"
                ).build().also { INSTANCE = it }
            }
        }
    }
}
```

---

## 🔒 Arsitektur MVVM

```
UI (Fragment) ──▶ ViewModel ──▶ Repository ──▶ API (Retrofit)
                                           └──▶ Local DB (Room)
```

- **Fragment** hanya observasi LiveData dari ViewModel — tidak langsung akses data
- **ViewModel** memisahkan logika bisnis dari UI
- **Repository** menjadi single source of truth antara API dan database lokal

---

## 📸 Screenshots

> *(Tambahkan screenshot aplikasi di sini)*
>
> Contoh: Home screen, Search screen, Detail screen, Favorit screen

---

## 🔗 Link Repositori

**GitHub:** [https://github.com/Audri25/ManwhaR](https://github.com/Audri25/ManwhaR)

---

<div align="center">
  Dibuat oleh <strong>Audri Dudik Nuriman</strong> & <strong>Revaldo Achmad Baihaqi Putra Syamyuan</strong><br>
  Mata Kuliah Mobile Computing · 2025-2026
</div>
