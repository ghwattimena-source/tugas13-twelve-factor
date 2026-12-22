# Tugas 13 - Implementasi Twelve-Factor App (SaaS)

Proyek ini merupakan aplikasi API sederhana menggunakan **Python (FastAPI)** untuk memenuhi **Tugas 13** mata kuliah **Komputasi Awan dan Terdistribusi (CAK3EAB3)**.

Aplikasi ini menerapkan **3 prinsip metodologi Twelve-Factor App**:
1. **Codebase**: Satu repositori kode yang dikelola menggunakan Git dan disimpan di GitHub (`git init`, `.gitignore`, dan *push* ke repositori utama).
2. **Dependencies**: Seluruh pustaka eksternal dideklarasikan secara eksplisit dan diisolasi menggunakan `requirements.txt` (untuk `venv`/`pip`) serta `conda.yml` (opsional untuk pengguna Conda).
3. **Config**: Konfigurasi aplikasi (`APP_NAME`, `APP_ENV`, dan `PORT`) disimpan pada *environment variables* melalui file `.env` (dengan `.env.example` sebagai *template* di repositori), bukan di-*hardcode* di dalam kode sumber.

## Struktur Folder
```text
tugas13-twelve-factor/
├── app.py
├── requirements.txt
├── conda.yml
├── .env.example
├── .gitignore
└── README.md