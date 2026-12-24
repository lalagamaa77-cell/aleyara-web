import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  ExternalLink,
  LogIn,
  LogOut,
  MessageSquareHeart,
  Send,
  Star,
  Trash2,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { PRODUCTS } from '../data/products';
import {
  db,
  getFriendlyFirestoreMessage,
  logFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import type { Testimonial } from '../types';

interface TestimoniViewProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  onNotify: (msg: string) => void;
}

function toMillis(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts) {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

function formatDateId(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function TestimoniView({
  user,
  authReady,
  isAdmin,
  onNotify,
}: TestimoniViewProps) {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [appBought, setAppBought] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (user?.displayName && !customerName) {
      setCustomerName(user.displayName.slice(0, 40));
    }
  }, [user, customerName]);

  useEffect(() => {
    if (!authReady) return;
    setLoading(true);
    const colPath = 'testimonials';
    const q = query(
      collection(db, colPath),
      where('rating', 'in', [1, 2, 3, 4, 5]),
      limit(60)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: Testimonial[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorUid: String(data.authorUid ?? ''),
            customerName: String(data.customerName ?? ''),
            appBought: String(data.appBought ?? ''),
            rating: Number(data.rating ?? 5),
            message: String(data.message ?? ''),
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt),
          };
        });
        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setItems(list);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        logFirestoreError(error, OperationType.LIST, colPath);
        setFormError(getFriendlyFirestoreMessage(error));
      }
    );

    return unsubscribe;
  }, [authReady]);

  const avgRating = useMemo(() => {
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, i) => acc + i.rating, 0);
    return sum / items.length;
  }, [items]);

  const handleLogin = async () => {
    setAuthBusy(true);
    try {
      await signInWithGoogle();
      onNotify('Berhasil masuk! Sekarang kamu bisa kirim testimoni.');
    } catch {
      onNotify('Login dibatalkan atau gagal, coba lagi ya.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!user.emailVerified) {
      setFormError('Akun Google kamu perlu terverifikasi untuk mengirim testimoni.');
      return;
    }

    const cleanName = customerName.trim().slice(0, 40);
    const cleanApp = appBought.trim().slice(0, 60);
    const cleanMsg = message.trim().slice(0, 400);

    if (!cleanName) {
      setFormError('Nama / username wajib diisi.');
      return;
    }
    if (!cleanApp) {
      setFormError('Sebutkan aplikasi yang dibeli ya.');
      return;
    }
    if (cleanMsg.length < 5) {
      setFormError('Pesan testimoni minimal 5 karakter ya.');
      return;
    }

    setFormError(null);
    setSubmitting(true);
    const colPath = 'testimonials';
    try {
      await addDoc(collection(db, colPath), {
        authorUid: user.uid,
        customerName: cleanName,
        appBought: cleanApp,
        rating: Math.max(1, Math.min(5, Math.round(rating))),
        message: cleanMsg,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setAppBought('');
      setRating(5);
      setMessage('');
      onNotify('Makasih banyak testimoninya, kak! 💖');
    } catch (error) {
      logFirestoreError(error, OperationType.CREATE, colPath);
      const msg = getFriendlyFirestoreMessage(error);
      setFormError(msg);
      onNotify(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      setConfirmDeleteId(null);
      onNotify('Testimoni dihapus.');
    } catch (error) {
      logFirestoreError(error, OperationType.DELETE, `testimonials/${id}`);
      const msg = getFriendlyFirestoreMessage(error);
      setFormError(msg);
      onNotify(msg);
    }
  };

  return (
    <div className="animate-page-enter space-y-5">
      {/* Header + Summary */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display glow-title text-xl sm:text-2xl font-bold text-[#2b2540]">
              💌 Testimoni Customer
            </h1>
            <p className="text-xs font-semibold text-[#6c6384]">
              Tersimpan otomatis & langsung muncul real-time
            </p>
          </div>

          <a
            href={STORE_CONFIG.testiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-bounce inline-flex items-center gap-1.5 h-10 px-4 rounded-2xl bg-[#fff4bd] border border-[#f5dc78] text-[#4a3700] font-display text-xs sm:text-sm font-bold whitespace-nowrap"
          >
            <span>Arsip Bukti</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-gradient-to-r from-[#fff8d6] to-[#ffeaf4] border border-white px-4 py-3">
            <p className="text-[11px] font-bold text-[#6c6384]">Rating Rata-rata</p>
            <p className="tabular-nums font-display text-xl sm:text-2xl font-bold text-[#2b2540] flex items-center gap-1.5 mt-0.5">
              <span>{items.length > 0 ? avgRating.toFixed(1) : '-'}</span>
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-r from-[#e8f4ff] to-[#f1ebff] border border-white px-4 py-3">
            <p className="text-[11px] font-bold text-[#6c6384]">Total Testimoni</p>
            <p className="tabular-nums font-display text-xl sm:text-2xl font-bold text-[#6d28d9] mt-0.5">
              {items.length}
            </p>
          </div>
        </div>
      </section>

      {/* Write Testimonial Form */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#2b2540] flex items-center gap-2">
            <MessageSquareHeart className="w-5 h-5 text-pink-500" />
            <span>Tulis Testimoni Kamu</span>
          </h2>
          {user && (
            <button
              type="button"
              onClick={() => signOutUser()}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6c6384] hover:text-rose-600"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          )}
        </div>

        {!user ? (
          <div className="rounded-2xl bg-[#f7f4ff] border border-purple-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-semibold text-[#4f4766]">
              Masuk dengan akun Google sebentar yuk biar testimoni kamu terverifikasi & bebas spam!
            </p>
            <button
              type="button"
              disabled={authBusy}
              onClick={handleLogin}
              className="glow-btn-primary btn-bounce inline-flex items-center justify-center gap-2 h-11 px-5 rounded-2xl font-display text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <LogIn className="w-4 h-4" />
              <span>{authBusy ? 'Memuat...' : 'Masuk Google'}</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">
                  Nama / Username *
                </span>
                <input
                  required
                  maxLength={40}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Dinda / @dinda"
                  className="w-full h-11 px-3.5 rounded-2xl bg-white border border-purple-200/80 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">
                  Aplikasi yang Dibeli *
                </span>
                <input
                  required
                  maxLength={60}
                  list="aleyara-apps-list"
                  value={appBought}
                  onChange={(e) => setAppBought(e.target.value)}
                  placeholder="Contoh: Netflix 1P1U 1bln"
                  className="w-full h-11 px-3.5 rounded-2xl bg-white border border-purple-200/80 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <datalist id="aleyara-apps-list">
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name} />
                  ))}
                </datalist>
              </label>
            </div>

            <div className="space-y-1">
              <span className="block text-xs font-bold text-[#4b3f6b]">Rating</span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`${star} bintang`}
                    onClick={() => setRating(star)}
                    className="btn-bounce p-1.5 rounded-xl bg-white border border-purple-100 hover:border-amber-300"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-purple-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <span className="flex items-center justify-between text-xs font-bold text-[#4b3f6b]">
                <span>Pesan Testimoni *</span>
                <span className="tabular-nums text-[11px] text-[#7c7296]">
                  {message.length}/400
                </span>
              </span>
              <textarea
                required
                rows={3}
                minLength={5}
                maxLength={400}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritain pengalaman order di Aleyara's Store yaa!"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-purple-200/80 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300 resize-none"
              />
            </label>

            {formError && (
              <p role="alert" className="text-xs font-bold text-rose-600">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="glow-btn-primary btn-bounce inline-flex items-center justify-center gap-2 h-11 px-6 rounded-2xl font-display text-sm font-bold"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Mengirim...' : 'Kirim Testimoni'}</span>
            </button>
          </form>
        )}
      </section>

      {/* Live Feed */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#2b2540] px-1">
          Kata Customer Terbaru
        </h2>

        {loading ? (
          <div className="glow-card rounded-[24px] p-8 text-center text-sm font-semibold text-[#6c6384]">
            Memuat testimoni...
          </div>
        ) : items.length === 0 ? (
          <div className="glow-card rounded-[24px] p-8 text-center space-y-1.5">
            <p className="font-display text-lg font-bold text-[#2b2540]">
              Jadilah yang pertama kasih testimoni!
            </p>
            <p className="text-sm text-[#5a5270]">
              Atau cek arsip bukti transaksi lainnya di bit.ly/testibycustku.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {items.map((item) => {
              const canDelete = Boolean(
                user && (isAdmin || user.uid === item.authorUid)
              );
              return (
                <article
                  key={item.id}
                  className="glow-card rounded-[22px] p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#2b2540] truncate">
                        {item.customerName}
                      </h3>
                      <p className="text-[11px] font-bold text-[#6d28d9] truncate">
                        {item.appBought}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0" aria-label={`${item.rating} dari 5 bintang`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < item.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-purple-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#4f4766] whitespace-pre-line break-words">
                    {item.message}
                  </p>

                  <div className="pt-2 border-t border-purple-100/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#7c7296]">
                      {formatDateId(item.createdAtMs)}
                    </span>

                    {canDelete && (
                      <div className="flex items-center gap-1.5">
                        {confirmDeleteId === item.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              className="btn-bounce h-7 px-2.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold"
                            >
                              Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="btn-bounce h-7 px-2 rounded-lg bg-white border border-purple-200 text-[11px] font-bold text-[#4b3f6b]"
                            >
                              Batal
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label="Hapus testimoni"
                            className="btn-bounce p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
