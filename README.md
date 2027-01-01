
# Tugas 14 - AWS Deployment

Pengembangan lanjutan dari Tugas 13 - Twelve-Factor App
untuk mata kuliah Komputasi Awan dan Terdistribusi
(CAK3EAB3).

## Informasi Kelompok

- Kelompok: 7
- Kelas: IF-49-EXT02
- Universitas: Telkom University

### Anggota Kelompok

1. Riffqi Dava Sundara
2. Maharani Tyasworo
3. Rafie Novianto Sudrajat
4. Godwin Halley Wattimena

## Teknologi

- Python
- FastAPI
- Uvicorn
- Python-dotenv
- Git dan GitHub

## Twelve-Factor App

### 1. Codebase

Seluruh source code dikelola menggunakan satu
repository GitHub.

### 2. Dependencies

Dependensi dideklarasikan dalam requirements.txt
dan conda.yml.

### 3. Config

Konfigurasi aplikasi dipisahkan dari source code
menggunakan environment variables pada file .env.

## Struktur Project

    tugas13-twelve-factor/
    |-- app.py
    |-- run.py
    |-- requirements.txt
    |-- conda.yml
    |-- .env.example
    |-- .gitignore
    |-- README.md

## Instalasi Windows

Pastikan Python 3.11 atau versi kompatibel sudah
terinstal.

Buat virtual environment:

    python -m venv venv

Aktifkan virtual environment:

    .\venv\Scripts\Activate.ps1

Instal dependencies:

    python -m pip install -r requirements.txt

Buat konfigurasi environment jika belum tersedia:

    Copy-Item .env.example .env

## Menjalankan Aplikasi

    python run.py

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Informasi aplikasi |
| GET | /health | Status back-end |
| GET | /docs | Swagger UI |
| GET | /redoc | API Documentation |

## Local Development

- API: http://127.0.0.1:8000
- Health Check: http://127.0.0.1:8000/health
- Swagger UI: http://127.0.0.1:8000/docs

## Deployment AWS

Target deployment:

- Ubuntu Server
- Amazon EC2
- Apache2
- Nginx
- FastAPI
- Systemd
- AWS Security Group

Panduan deployment akan dilengkapi pada tahap
implementasi AWS EC2.

## Repository

https://github.com/ghwattimena-source/tugas13-twelve-factor



## Front-end Development

Front-end dikembangkan menggunakan HTML5, CSS3,
dan Vanilla JavaScript tanpa framework tambahan.

### Struktur Front-end

    frontend/
    |-- index.html
    |-- style.css
    |-- config.js
    |-- script.js

### Menjalankan Back-end

Aktifkan virtual environment:

    .\venv\Scripts\Activate.ps1

Jalankan FastAPI:

    python run.py

Back-end tersedia pada:

    http://127.0.0.1:8000

### Menjalankan Front-end

Buka terminal kedua pada folder utama project.

    python -m http.server 5500 --bind 127.0.0.1 --directory frontend

Front-end tersedia pada:

    http://127.0.0.1:5500

### Fitur Front-end

- Responsive web interface.
- Application overview.
- Real-time API request melalui Fetch API.
- Automatic health check setiap 30 detik.
- API Explorer.
- JSON response viewer.
- Copy API response.
- API documentation link.
- Error handling.
- Informasi anggota kelompok.

### Konfigurasi API

Alamat back-end dikonfigurasi melalui:

    frontend/config.js

Development:

    API_BASE_URL: "http://127.0.0.1:8000"

Production:

    API_BASE_URL: "http://BACKEND_PUBLIC_DNS:8000"

### Deployment Front-end

Front-end dipersiapkan untuk deployment menggunakan
Nginx pada AWS EC2 Ubuntu Server.

Tidak diperlukan Node.js, npm, atau proses build.

Panduan konfigurasi Nginx dan AWS Security Group
akan dilengkapi pada tahap deployment.
