"use client";

import { useState } from "react";
import { CheckCircle, Upload, User, Mail, Phone, MapPin, Calendar, Users, FileText } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const jalurOptions = [
  "Jalur Selo",
  "Jalur Wekas",
  "Jalur Suwanting",
  "Jalur Cuntel",
  "Jalur Thekelan",
  "Jalur Sipit Urang",
];

type Status = "menunggu" | "diverifikasi" | "disetujui" | "selesai";

const statusSteps: { key: Status; label: string; desc: string }[] = [
  { key: "menunggu", label: "Menunggu", desc: "Data diterima, menunggu verifikasi admin" },
  { key: "diverifikasi", label: "Diverifikasi", desc: "Admin sedang memverifikasi data pendaki" },
  { key: "disetujui", label: "Disetujui", desc: "SIMAKSI disetujui, siap cetak tiket" },
  { key: "selesai", label: "Selesai", desc: "Pendakian selesai, terima kasih!" },
];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
  const [form, setForm] = useState({
    nama: "",
    email: "",
    hp: "",
    jalur: "",
    tanggal: "",
    jumlah: "",
    catatan: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-24" style={{ backgroundColor: "oklch(0.97 0.01 148)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <div>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Booking SIMAKSI
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                Daftar izin masuk kawasan (SIMAKSI) secara online. Proses verifikasi 1&ndash;2 hari kerja.
              </p>

              <div className="space-y-3">
                <h3 className="font-semibold text-foreground mb-4">Status Proses Booking</h3>
                {statusSteps.map((step, i) => (
                  <div key={step.key} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          i === 0
                            ? "bg-primary text-white"
                            : "bg-border text-muted-foreground"
                        }`}
                      >
                        {i + 1}
                      </div>
                      {i < statusSteps.length - 1 && (
                        <div className="w-px h-8 bg-border mt-1" />
                      )}
                    </div>
                    <div className="pt-1">
                      <p className={`text-sm font-semibold ${
                        i === 0 ? "text-primary" : "text-muted-foreground"
                      }`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-5 rounded-2xl border border-border bg-white">
                <p className="text-sm font-semibold text-foreground mb-2">Persyaratan Dokumen</p>
                <ul className="space-y-1.5">
                  {[
                    "KTP / SIM yang masih berlaku",
                    "Surat keterangan sehat (opsional)",
                    "Bukti asuransi perjalanan (opsional)",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            {submitted ? (
              <div className="bg-white rounded-3xl border border-border p-10 text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "oklch(0.94 0.02 148)" }}
                >
                  <CheckCircle className="w-8 h-8" style={{ color: "oklch(0.38 0.11 148)" }} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                  Booking Diterima!
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Terima kasih, <strong>{form.nama}</strong>. Pengajuan SIMAKSI kamu sudah kami terima.
                  Kami akan menghubungi via email <strong>{form.email}</strong> dalam 1&ndash;2 hari kerja.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Buat Booking Baru
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-border p-8"
                noValidate
              >
                <h3 className="font-heading text-xl font-bold text-foreground mb-7">
                  Form Pendaftaran SIMAKSI
                </h3>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="nama" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                        <User className="w-3 h-3" /> Nama Lengkap
                      </label>
                      <input
                        id="nama"
                        name="nama"
                        type="text"
                        required
                        value={form.nama}
                        onChange={handleChange}
                        placeholder="Nama sesuai KTP"
                        className="h-11 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="hp" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                        <Phone className="w-3 h-3" /> Nomor HP
                      </label>
                      <input
                        id="hp"
                        name="hp"
                        type="tel"
                        required
                        value={form.hp}
                        onChange={handleChange}
                        placeholder="08xx xxxx xxxx"
                        className="h-11 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                      <Mail className="w-3 h-3" /> Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@contoh.com"
                      className="h-11 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="jalur" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                        <MapPin className="w-3 h-3" /> Jalur Pendakian
                      </label>
                      <select
                        id="jalur"
                        name="jalur"
                        required
                        value={form.jalur}
                        onChange={handleChange}
                        className="h-11 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      >
                        <option value="">Pilih Jalur</option>
                        {jalurOptions.map((j) => (
                          <option key={j} value={j}>{j}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="jumlah" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                        <Users className="w-3 h-3" /> Jumlah Pendaki
                      </label>
                      <input
                        id="jumlah"
                        name="jumlah"
                        type="number"
                        required
                        min="1"
                        max="50"
                        value={form.jumlah}
                        onChange={handleChange}
                        placeholder="1"
                        className="h-11 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tanggal" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" /> Tanggal Pendakian
                    </label>
                    <input
                      id="tanggal"
                      name="tanggal"
                      type="date"
                      required
                      value={form.tanggal}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="h-11 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="identitas" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                      <Upload className="w-3 h-3" /> Upload Identitas (KTP/SIM)
                    </label>
                    <label
                      htmlFor="identitas"
                      className="flex items-center gap-3 h-11 px-4 rounded-xl border border-dashed border-border bg-background text-sm text-muted-foreground cursor-pointer hover:border-primary hover:text-primary transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      {fileName || "Pilih file (JPG, PNG, PDF max 5MB)"}
                    </label>
                    <input
                      id="identitas"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFile}
                      className="sr-only"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="catatan" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                      <FileText className="w-3 h-3" /> Catatan Tambahan
                    </label>
                    <textarea
                      id="catatan"
                      name="catatan"
                      value={form.catatan}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Kondisi kesehatan, kebutuhan khusus, atau catatan lainnya..."
                      className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
                  >
                    Kirim Permohonan SIMAKSI
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
