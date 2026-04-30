# Perencanaan Implementasi API Logout User

Dokumen ini berisi panduan teknis langkah demi langkah untuk mengimplementasikan fitur *Logout* pengguna. Dokumen ini dirancang agar mudah diikuti oleh *junior programmer* atau model AI pelaksana.

## Spesifikasi API

- **Endpoint**: `DELETE /api/users/logout`
- **Headers yang Diperlukan**: 
  - `Authorization`: `Bearer <access_token>` (Token ini adalah token autentikasi yang saat ini tersimpan di tabel `users`).
- **Response Berhasil (HTTP 200)**:
  ```json
  {
      "data": "OK"
  }
  ```
- **Response Gagal (HTTP 401 - Unauthorized)**:
  ```json
  {
      "error": "Unauthorized"
  }
  ```

---

## Tahapan Implementasi

Untuk mengerjakan fitur ini, ikuti urutan pengerjaan berikut secara berurutan:

### 1. Implementasi Service (Logika Bisnis)
Buat fungsi yang bertugas melakukan interaksi dengan database untuk menghapus/menonaktifkan token pengguna yang sedang *login*.
- **Target File**: `src/services/user-service.ts`
- **Tugas**:
  - Buat fungsi baru, misalnya `logoutUser(token: string)`.
  - Gunakan `drizzle-orm` untuk mencari user di database yang memiliki `token` tersebut.
  - **Validasi**: Jika user tidak ditemukan, lemparkan error (contoh: `throw new Error("Unauthorized")`).
  - **Hapus Sesi/Token**: Jika user ditemukan, lakukan operasi `UPDATE` pada tabel tersebut. Ubah nilai kolom `token` menjadi `null`. *(Catatan: Instruksi awal menyebutkan tabel `sessions`, namun karena saat ini token disimpan langsung di tabel `users`, maka cukup set field `token` di tabel `users` menjadi `null`)*.
  - Kembalikan pesan sukses.

### 2. Pembuatan Route (Endpoint API)
Buat jalur komunikasi HTTP (endpoint) yang akan menerima *request DELETE*, mengekstrak *header*, dan memanggil *service*.
- **Target File**: `src/routes/user-routes.ts`
- **Tugas**:
  - Tambahkan metode `.delete("/users/logout", ...)` di dalam *router* Elysia.
  - **Ekstrak Header**: Ambil nilai dari header `Authorization`.
  - **Pengecekan Awal**: Jika header `Authorization` kosong atau tidak diawali dengan string `"Bearer "`, langsung kembalikan status HTTP 401 dan respon `{"error": "Unauthorized"}`.
  - **Parsing Token**: Ekstrak nilai token yang sebenarnya (hilangkan `"Bearer "`).
  - **Panggil Service**: Jalankan fungsi `logoutUser(token)` yang sudah dibuat di langkah 1.
  - **Tangani Response**:
    - Jika eksekusi sukses: Kembalikan respon `{ "data": "OK" }`.
    - Jika gagal (menangkap error "Unauthorized"): *Set* status HTTP ke 401 dan kembalikan `{ "error": "Unauthorized" }`.

### 3. Pengujian (Testing)
- Pastikan server berjalan normal tanpa error saat dikompilasi (`bun run dev`).
- Uji endpoint menggunakan Postman, cURL, atau REST Client.
- **Skenario Tes**:
  1. *Request* dengan token yang valid (yang ada di database) -> Harus mengembalikan `{"data": "OK"}`.
  2. Cek database -> Pastikan field `token` untuk user tersebut sekarang bernilai `null` (atau terhapus).
  3. Lakukan *request* GET Current User atau Logout sekali lagi menggunakan token yang sama -> Harus gagal dan mengembalikan `401 Unauthorized` karena token sudah tidak valid/dihapus.
