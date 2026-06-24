1. Buatkan github issue, isinya hanya Hellow Word, gunakan Github CLI di komputer saya untuk membuat github issue nya



2. buatkan issue.md berisi planning untuk membuat projek baru di folder ini

mengunakan Bun

dan gunakan dependency
- elysiajs sebagai framework
- drizzle
- Mysql

jangan terlalu low level atau detail 
intruksikan secara hignt level
nanti dokumen planningnya akan digunakan oleh programmer atau model yang lebih murah untuk diimplementasikan


3. submit @issue.md sebagai github issue baru

4. buatkan pull request ke branch main di github atas perubahan ini


## Code GENERATION
-> Menulis function /class
-> Melakukan refactoring
-> Melakukan perbaikan bug
-> Menambahkan fitur baru
-> Implementasi algoritma/logic 

Exp 1
Membuat tabel users 
Membuat API untuk user registration
Membuat tabel sessions
membuat API untuk get current user
membuat API untuk reset password (menggunakan refresh token)
Membuat API untuk user login
Membuat API untuk user logout


propmt 1
-> buatkan issue.md yang berisi perencanaan untuk nanti diimplemntasikan oleh junior praogramer atau model lebih murah

isi dari planningnya adalah sebagai berikut
buat table users:
id integer auto increment
name varchar 255 not null
emai varchar 255 not null unique 
password varchar 255 not null (password hash dari bcrypt)
createdAt datetime default current_timestamp
updatedAt datetime default current_timestamp on update current_timestamp

Buatkan API unutk registrasi user baru
endpoint : POST /api/users

request body
{
    "name": "nendi",
    "email": "[EMAIL_ADDRESS]",
    "password": "[PASSWORD]"
}

response
{
    "message": "User created successfully"
}

response gagal
{
    "message": "User already exists"
}

Struktur folder di dalam src
- routes : ini berisi routing elysia js
- services : ini berisi logic atau controller
- db : ini berisi konfigurasi database dan schema

Struktur file
- routes : 
    user-routes.ts
- services :
    user-service.ts
- db :
    schemas/
    index.ts

Jelasakan tahapan-tahapan yang harus dilakukan untuk implementasi fiture ini anggap nanti yang implementasikan junior programer atau model ai yang lebih murah.

2. submit @issue.md sebagai github issue baru

3. Buat Branch feature/user-registration

4. implementsikan issue https://github.com/nndfeb/belajar-vibe-coding/issues/5


5. commit dan buatkan PR (Pull Request) ke branch main

6. kembali ke branch main pull terbaru


buat branch baru bernama feature/get-current-user
--> Code Berkutnya


buatkan issue.md yang berisi perencanaan untuk nanti diimplemntasikan oleh junior praogramer atau model lebih murah

Buatkan API unutk Get user yang sudah login
endpoint : GET /api/users/me
Headers:
- Authorization: Bearer <access_token> token adalah token yang ada di table usres

response
{
    "data": {
        id: "user id",
        name: "nama user",
        email: "email user",
        createdAt: "tanggal dibuat",
        updatedAt: "tanggal diupdate",
    }
}

response gagal
{
    "error": "Unauthorized"
}

Struktur folder di dalam src
- routes : ini berisi routing elysia js
- services : ini berisi logic atau controller
- db : ini berisi konfigurasi database dan schema

Struktur file
- routes : 
    user-routes.ts
- services :
    user-service.ts


Jelasakan tahapan-tahapan yang harus dilakukan untuk implementasi fiture ini anggap nanti yang implementasikan junior programer atau model ai yang lebih murah.


# Code Review (gunakan model yang berbeda)
- Review code untuk best practice
- Saran optimasi performa
- Refactor code legacy
- Menghindari celah keamanan


buatkan issue.md yang berisi perencanaan untuk nanti diimplemntasikan oleh junior praogramer atau model lebih murah

Buatkan API unutk Get user yang sudah login
endpoint : Delete /api/users/logout
Headers:
- Authorization: Bearer <access_token> token adalah token yang ada di table usres

response
{
    "data": "OK"
}

response gagal
{
    "error": "Unauthorized"
}

Struktur folder di dalam src
- routes : ini berisi routing elysia js
- services : ini berisi logic atau controller
- db : ini berisi konfigurasi database dan schema

Struktur file
- routes : 
    user-routes.ts
- services :
    user-service.ts


Jelasakan tahapan-tahapan yang harus dilakukan untuk implementasi fiture ini anggap nanti yang implementasikan junior programer atau model ai yang lebih murah.


