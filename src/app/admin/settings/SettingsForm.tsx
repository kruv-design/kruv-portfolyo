"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { SiteSettings } from "@/types";
import { Field } from "@/components/ui/Field";
import { toast } from "@/components/ui/Toast";

export function SettingsForm({ initial }: { initial: SiteSettings }) {
  const [state, setState] = useState(initial);
  const [pending, start] = useTransition();
  const router = useRouter();

  function onSave(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(json.error ?? "Hata.", "error");
        return;
      }
      toast("Ayarlar kaydedildi.");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSave}>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="h2">Ayarlar</h1>
        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary disabled:opacity-60"
        >
          {pending ? "Kaydediliyor…" : "Kaydet"}
        </button>
      </div>

      <div className="adm-card mb-5 p-7">
        <div
          className="mb-5 border-b pb-3 b1 font-medium"
          style={{ borderColor: "var(--adm-border)", color: "var(--ink)" }}
        >
          Site Bilgileri
        </div>
        <div className="flex flex-col gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Site Adı">
              <input
                type="text"
                className="form-input"
                value={state.siteAdi}
                onChange={(e) =>
                  setState((s) => ({ ...s, siteAdi: e.target.value }))
                }
              />
            </Field>
            <Field label="Alt Başlık">
              <input
                type="text"
                className="form-input"
                value={state.tagline}
                onChange={(e) =>
                  setState((s) => ({ ...s, tagline: e.target.value }))
                }
              />
            </Field>
          </div>
          <Field label="Footer Yazısı">
            <input
              type="text"
              className="form-input"
              value={state.footerYazi}
              onChange={(e) =>
                setState((s) => ({ ...s, footerYazi: e.target.value }))
              }
            />
          </Field>
        </div>
      </div>

      <div className="adm-card mb-5 p-7">
        <div
          className="mb-5 border-b pb-3 b1 font-medium"
          style={{ borderColor: "var(--adm-border)", color: "var(--ink)" }}
        >
          Anasayfa showreel
        </div>
        <p className="b1 mb-5" style={{ color: "var(--b1-color)" }}>
          Hero altı showreel. Masaüstü (≥900px) ve mobil (≤899px) tamamen ayrı alanlar —
          birbirine düşmez. Poster zorunlu. Cloudinary{" "}
          <span className="b2">public_id</span> veya <span className="b2">https://</span> URL.
        </p>
        <p
          className="b2 mb-4 font-medium"
          style={{ color: "var(--ink)" }}
        >
          Web (masaüstü)
        </p>
        <div className="mb-6 flex flex-col gap-5">
          <Field label="homeVideoPoster">
            <input
              type="text"
              className="form-input"
              placeholder="kruv-portfolio/home-poster-web"
              value={state.homeVideoPoster}
              onChange={(e) =>
                setState((s) => ({ ...s, homeVideoPoster: e.target.value }))
              }
            />
          </Field>
          <Field label="homeVideo (isteğe bağlı — video public_id veya MP4 delivery URL; embed linki değil)">
            <input
              type="text"
              className="form-input"
              placeholder="kruv-portfolio/home-loop-web"
              value={state.homeVideo}
              onChange={(e) =>
                setState((s) => ({ ...s, homeVideo: e.target.value }))
              }
            />
          </Field>
        </div>
        <p
          className="b2 mb-4 font-medium"
          style={{ color: "var(--ink)" }}
        >
          Mobil (telefon)
        </p>
        <div className="flex flex-col gap-5">
          <Field label="homeVideoPosterMobile">
            <input
              type="text"
              className="form-input"
              placeholder="kruv-portfolio/home-poster-mobile"
              value={state.homeVideoPosterMobile}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  homeVideoPosterMobile: e.target.value,
                }))
              }
            />
          </Field>
          <Field label="homeVideoMobile (isteğe bağlı)">
            <input
              type="text"
              className="form-input"
              placeholder="kruv-portfolio/home-loop-mobile"
              value={state.homeVideoMobile}
              onChange={(e) =>
                setState((s) => ({ ...s, homeVideoMobile: e.target.value }))
              }
            />
          </Field>
        </div>
      </div>

      <div className="adm-card mb-5 p-7">
        <div
          className="mb-5 border-b pb-3 b1 font-medium"
          style={{ borderColor: "var(--adm-border)", color: "var(--ink)" }}
        >
          Sosyal medya (footer ikonları)
        </div>
        <p className="b1 mb-5" style={{ color: "var(--b1-color)" }}>
          Boş bırakılanlar gösterilmez. Tam adres girin (örn.{" "}
          <span className="b2">https://instagram.com/kruvmedya</span>).
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Instagram">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.instagramUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, instagramUrl: e.target.value }))
              }
            />
          </Field>
          <Field label="X (Twitter)">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.xUrl}
              onChange={(e) => setState((s) => ({ ...s, xUrl: e.target.value }))}
            />
          </Field>
          <Field label="LinkedIn">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.linkedinUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, linkedinUrl: e.target.value }))
              }
            />
          </Field>
          <Field label="Behance">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.behanceUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, behanceUrl: e.target.value }))
              }
            />
          </Field>
          <Field label="Dribbble">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.dribbbleUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, dribbbleUrl: e.target.value }))
              }
            />
          </Field>
          <Field label="Pinterest">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.pinterestUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, pinterestUrl: e.target.value }))
              }
            />
          </Field>
          <Field label="YouTube">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.youtubeUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, youtubeUrl: e.target.value }))
              }
            />
          </Field>
          <Field label="GitHub">
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              className="form-input"
              value={state.githubUrl}
              onChange={(e) =>
                setState((s) => ({ ...s, githubUrl: e.target.value }))
              }
            />
          </Field>
        </div>
      </div>

      <div className="adm-card p-7">
        <div className="mb-3 b1 font-medium" style={{ color: "var(--ink)" }}>
          Güvenlik
        </div>
        <p className="b2" style={{ color: "var(--b2-color)" }}>
          Şifre değişiklikleri <strong>Supabase Dashboard → Authentication</strong>
          {" "}üzerinden yapılır. E-posta ve şifre sıfırlama akışları tamamen
          Supabase tarafından yönetilir; hiçbir credential burada saklanmaz.
        </p>
      </div>
    </form>
  );
}
