import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';
import { getStoreOpenStatus, STORE_CONFIG } from '../config/store';
import { buildWhatsAppAskUrl } from '../utils/format';
import { BrandSocialIcon } from './AppLogo';

interface HowToOrderViewProps {
  onOpenCatalog: () => void;
  onOpenCart: () => void;
}

type InfoSection = 'howto' | 'tnc' | 'faq';

const HOW_TO_STEPS = [
  'Pilih produk yang kamu inginkan, tentukan varian serta durasinya, lalu masukkan ke keranjang.',
  'Buka keranjang dan lanjutkan ke checkout dengan mengisi data pesanan.',
  'Setelah checkout, kamu akan otomatis diarahkan ke WhatsApp Aleyara Store.',
  'Tunggu konfirmasi admin mengenai stok, detail pesanan, dan total pembayaran.',
  'Jika semuanya sudah sesuai, lakukan pembayaran melalui metode yang diberikan admin.',
  'Kirim bukti pembayaran dan tunggu pesananmu diproses. Akun akan dikirim setelah proses selesai.',
];

const TNC_SECTIONS = [
  {
    title: '1. Pemesanan',
    points: [
      'Pastikan produk, varian, dan durasi yang dipilih sudah sesuai.',
      'Checkout melalui website belum berarti pesanan langsung diproses.',
      'Pesanan wajib dikonfirmasi terlebih dahulu melalui WhatsApp admin.',
      'Ketersediaan stok akan diperiksa sebelum pembayaran dilakukan.',
    ],
  },
  {
    title: '2. Pembayaran',
    points: [
      'Pembayaran dilakukan melalui WhatsApp setelah mendapatkan konfirmasi admin.',
      'Jangan melakukan pembayaran sebelum menerima instruksi dari admin.',
      'Pesanan akan diproses setelah pembayaran berhasil dikonfirmasi.',
      'Simpan bukti pembayaran sampai pesanan selesai.',
    ],
  },
  {
    title: '3. Waktu Pengerjaan',
    points: [
      'Estimasi pengerjaan normal sekitar 5–30 menit setelah pembayaran dikonfirmasi.',
      'Dalam kondisi tertentu, proses dapat membutuhkan waktu hingga 1×24 jam.',
      'Jika terdapat keterlambatan, admin akan memberikan informasi kepada customer.',
      'Mohon bersabar dan hindari mengirim pesan berulang selama proses berlangsung.',
    ],
  },
  {
    title: '4. Garansi',
    points: [
      'Garansi mengikuti durasi dan ketentuan yang berlaku pada masing-masing produk.',
      'Customer wajib menyimpan bukti login berupa screenshot setelah akun berhasil digunakan.',
      'Klaim garansi wajib disertai bukti kendala yang jelas.',
      'Kerusakan atau kendala akibat tindakan customer yang melanggar ketentuan tidak termasuk tanggungan garansi.',
      'Setiap klaim akan diperiksa terlebih dahulu oleh admin.',
    ],
  },
  {
    title: '5. Proses Klaim Garansi',
    points: [
      'Hubungi admin melalui WhatsApp.',
      'Sertakan ID pesanan dan screenshot kendala.',
      'Tunggu proses pengecekan dari admin.',
      'Estimasi penanganan akan diinformasikan sesuai jenis kendala dan antrean.',
    ],
  },
  {
    title: '6. Pembatalan & Refund',
    points: [
      'Pastikan seluruh detail pesanan sudah benar sebelum melakukan pembayaran.',
      'Jika stok tidak tersedia, admin akan menginformasikan pilihan penyelesaian kepada customer.',
      'Pengajuan pembatalan atau refund akan ditinjau berdasarkan kondisi pesanan dan ketentuan yang berlaku.',
      'Pesanan yang sudah diproses tidak dapat dibatalkan secara sepihak.',
    ],
  },
  {
    title: '7. Perpanjangan Akun (Renewal)',
    points: [
      'Pengajuan renewal dapat dilakukan melalui WhatsApp admin.',
      'Pastikan menghubungi admin sebelum masa aktif akun berakhir.',
      'Harga, ketersediaan, dan estimasi pengerjaan renewal akan dikonfirmasi terlebih dahulu.',
    ],
  },
  {
    title: '8. Etika Komunikasi',
    points: [
      'Gunakan bahasa yang sopan dan saling menghargai.',
      'Hindari spam atau mengirim pesan berulang dalam waktu singkat.',
      'Mohon menunggu admin membalas sesuai jam operasional.',
      'Admin berhak menghentikan pelayanan apabila customer melakukan tindakan yang tidak pantas.',
    ],
  },
  {
    title: '9. Ketentuan Produk',
    points: [
      'Setiap produk memiliki spesifikasi dan ketentuan penggunaan masing-masing.',
      'Customer wajib membaca deskripsi produk sebelum melakukan pemesanan.',
      'Untuk produk dengan sistem sharing, terdapat kemungkinan pembatasan akses atau penggunaan sesuai kebijakan penyedia layanan.',
      'Pilihan private dan sharing memiliki ketentuan serta harga yang berbeda.',
    ],
  },
  {
    title: '10. Persetujuan Ketentuan',
    text: 'Dengan melakukan pemesanan di Aleyara Store, customer dianggap telah membaca, memahami, dan menyetujui seluruh deskripsi produk serta ketentuan yang berlaku.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Berapa lama pesanan diproses?',
    a: 'Pesanan biasanya diproses sekitar 5–30 menit setelah pembayaran dikonfirmasi. Jika terdapat kendala atau antrean, proses bisa membutuhkan waktu lebih lama hingga 1×24 jam. Admin akan menginformasikan terlebih dahulu jika ada keterlambatan.',
  },
  {
    q: 'Bagaimana cara melakukan pembayaran?',
    a: 'Setelah checkout melalui website, kamu akan otomatis diarahkan ke WhatsApp Aleyara Store. Admin akan membantu konfirmasi stok dan detail pesanan, kemudian memberikan informasi pembayaran. Pembayaran dilakukan melalui WhatsApp, bukan langsung di website.',
  },
  {
    q: 'Apakah bisa pesan saat toko offline?',
    a: 'Tentu bisa! Kamu tetap dapat melakukan checkout kapan saja. Namun, pesan dan konfirmasi akan dibalas setelah admin kembali online. Mohon bersabar menunggu balasan, yaa.',
  },
  {
    q: 'Apakah semua akun bergaransi?',
    a: 'Garansi mengikuti ketentuan masing-masing produk. Untuk mengajukan klaim, customer wajib menyertakan bukti screenshot saat akun berhasil login serta memenuhi seluruh syarat dan ketentuan garansi.',
  },
  {
    q: 'Bagaimana jika akun mengalami kendala?',
    a: 'Jangan panik! Silakan screenshot kendala yang dialami, lalu kirimkan kepada admin Aleyara Store melalui WhatsApp. Admin akan membantu memeriksa dan memberikan solusi sesuai ketentuan yang berlaku.',
  },
  {
    q: 'Boleh tanya stok sebelum checkout?',
    a: 'Tentu boleh! Kamu bisa menghubungi admin melalui tombol Chat Admin untuk menanyakan ketersediaan stok, pilihan paket, durasi, maupun informasi produk lainnya.',
  },
  {
    q: 'Apakah harga di website sudah termasuk pembayaran?',
    a: 'Harga yang tertera merupakan harga produk. Checkout hanya digunakan untuk mengirim detail pesanan ke WhatsApp, bukan sebagai bukti pembayaran. Silakan tunggu konfirmasi admin sebelum melakukan transfer.',
  },
  {
    q: 'Bolehkah mengubah email atau password akun?',
    a: 'Mohon tidak mengubah informasi login akun tanpa persetujuan admin. Perubahan data tanpa izin dapat memengaruhi akses akun dan ketentuan garansi.',
  },
];

export function HowToOrderView({
  onOpenCatalog,
  onOpenCart,
}: HowToOrderViewProps) {
  const [section, setSection] = useState<InfoSection>('howto');
  const [openTncIdx, setOpenTncIdx] = useState<number | null>(0);
  const [expandAllTnc, setExpandAllTnc] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="animate-page-enter space-y-5">
      {/* Header & Section Tabs */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div>
          <h1 className="font-display glow-title text-xl sm:text-2xl font-bold text-[#2b2540]">
            ℹ️ Informasi Toko
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#6c6384] mt-0.5">
            Panduan How to Order, Terms & Conditions, dan pertanyaan umum (FAQ)
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#f3eeff]">
          {(
            [
              { key: 'howto', label: '🎀 Cara Order' },
              { key: 'tnc', label: '📋 TNC' },
              { key: 'faq', label: '🌷 FAQ' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSection(tab.key)}
              className={`btn-bounce h-11 rounded-xl font-display text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                section === tab.key
                  ? 'bg-white text-[#2b2540] shadow-sm'
                  : 'text-[#6c6384] hover:text-[#2b2540]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* TAB 1: HOW TO ORDER */}
      {section === 'howto' && (
        <section className="glow-card rounded-[26px] p-5 sm:p-6 space-y-5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#2b2540]">
            🎀 HOW TO ORDER — ALEYARA STORE
          </h2>

          <ol className="space-y-3">
            {HOW_TO_STEPS.map((text, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl bg-gradient-to-r from-[#f1f7ff] via-[#fff2f8] to-[#fffbe6] border border-white/90 px-4 py-3 shadow-xs"
              >
                <span className="tabular-nums shrink-0 w-7 h-7 rounded-full bg-white text-[#7c3aed] font-display text-sm font-bold flex items-center justify-center shadow-xs">
                  {idx + 1}
                </span>
                <p className="text-sm leading-relaxed font-semibold text-[#3f3856] pt-0.5">
                  {text}
                </p>
              </li>
            ))}
          </ol>

          <p className="text-center font-display text-base font-bold text-[#9d174d] pt-1">
            Thank you for shopping at Aleyara Store! ♡
          </p>

          <div className="flex flex-wrap gap-2.5 justify-center">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="glow-btn-primary btn-bounce inline-flex items-center gap-2 h-11 px-5 rounded-2xl font-display font-semibold text-sm"
            >
              <span>Mulai Pilih Produk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-bounce inline-flex items-center gap-2 h-11 px-5 rounded-2xl bg-white border border-purple-200 font-display font-semibold text-sm text-[#2b2540] hover:bg-purple-50"
            >
              <ShoppingBag className="w-4 h-4 text-[#7c3aed]" />
              <span>Buka Keranjang</span>
            </button>
          </div>
        </section>
      )}

      {/* TAB 2: TERMS & CONDITIONS */}
      {section === 'tnc' && (
        <section className="glow-card rounded-[26px] p-5 sm:p-6 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#2b2540]">
              📋 TERMS & CONDITIONS
            </h2>
            <button
              type="button"
              onClick={() => {
                const next = !expandAllTnc;
                setExpandAllTnc(next);
                setOpenTncIdx(next ? 0 : null);
              }}
              className="btn-bounce h-8 px-3 rounded-xl bg-white border border-purple-200 text-[11.5px] font-bold text-[#6d28d9] hover:bg-purple-50"
            >
              {expandAllTnc ? 'Tutup Semua' : 'Buka Semua'}
            </button>
          </div>

          <div className="space-y-2.5">
            {TNC_SECTIONS.map((sec, idx) => {
              const isOpen = expandAllTnc || openTncIdx === idx;
              return (
                <div
                  key={sec.title}
                  className="rounded-2xl bg-white/90 border border-purple-100 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      if (expandAllTnc) {
                        setExpandAllTnc(false);
                        setOpenTncIdx(idx);
                      } else {
                        setOpenTncIdx(openTncIdx === idx ? null : idx);
                      }
                    }}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-display text-sm sm:text-[15px] font-bold text-[#4c1d95] leading-snug">
                      {sec.title}
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-[#7c3aed] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-purple-50">
                      {sec.points ? (
                        <ul className="space-y-1.5 text-xs sm:text-[13.5px] leading-relaxed text-[#4f4766] list-disc pl-4">
                          {sec.points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4f4766]">
                          {sec.text}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm font-bold text-[#9d174d] pt-2 leading-relaxed">
            Terima kasih sudah mempercayakan kebutuhan premium app kamu kepada Aleyara Store. Happy shopping, sweeties! ♡
          </p>
        </section>
      )}

      {/* TAB 3: FAQ */}
      {section === 'faq' && (
        <section className="glow-card rounded-[26px] p-5 sm:p-6 space-y-3.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#2b2540]">
            🌷 ALEYARA STORE — FAQ
          </h2>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white/90 border border-purple-100 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-display text-sm sm:text-[15px] font-bold text-[#2b2540] leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-[#7c3aed] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-0.5 text-xs sm:text-[13.5px] leading-relaxed text-[#4f4766] border-t border-purple-50">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Contact Shortcuts */}
      <div className="glow-card rounded-[24px] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#2b2540]">
            Kontak Resmi Aleyara’s Store
          </h2>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5a5270]">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[#7c3aed]" />
            <span className="tabular-nums">{getStoreOpenStatus().hours}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {STORE_CONFIG.whatsappAdmins.map((admin) => (
            <a
              key={admin.id}
              href={buildWhatsAppAskUrl(undefined, admin.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn-whatsapp btn-bounce inline-flex items-center gap-2 h-11 px-4 rounded-2xl font-display font-semibold text-sm"
            >
              <BrandSocialIcon name="whatsapp" className="w-4 h-4" />
              <span>
                WA {admin.name} · {admin.display}
              </span>
            </a>
          ))}

          <a
            href={STORE_CONFIG.testiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-bounce inline-flex items-center gap-2 h-11 px-4 rounded-2xl bg-[#fff4bd] border border-[#f5dc78] text-[#4a3700] font-display font-semibold text-sm"
          >
            <span>Lihat Testimoni</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {STORE_CONFIG.xAccounts.map((acc) => (
            <a
              key={acc.handle}
              href={acc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bounce inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl bg-white border border-purple-200 text-[#2b2540] font-bold text-xs sm:text-sm hover:bg-sky-50"
            >
              <BrandSocialIcon name="x" className="w-3.5 h-3.5" />
              <span>{acc.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
