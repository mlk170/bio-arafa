import { useEffect, useState } from "react";
import { X, MessageCircle, Minus, Plus } from "lucide-react";
import { waLink, type Product } from "@/lib/products";
import { loadReCaptcha, executeReCaptcha } from "@/lib/recaptcha";

export function QuickOrderModal({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  // Honeypot field: bots sometimes fill fields like "website"; keep hidden from users
  const [website, setWebsite] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setVariantIdx(0);
    setQty(1);
  }, [product?.slug]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  if (!open || !product) return null;
  const variant = product.variants[variantIdx];
  const total = variant.price * qty;

  const message =
    `🌿 *Commande Bio Arafa*\n\n` +
    `Produit : ${product.name}\n` +
    `Format : ${variant.label}\n` +
    `Quantité : ${qty}\n` +
    `Total : ${total} DT\n` +
    (name ? `\nNom : ${name}` : "") +
    (address ? `\nAdresse : ${address}` : "");

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-foreground/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg bg-card rounded-t-3xl sm:rounded-3xl shadow-[var(--shadow-soft)] border border-border overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <div className="text-xs uppercase tracking-wider text-primary font-medium">
              Commande rapide
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground mt-0.5">
              {product.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="h-9 w-9 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          <div className="flex gap-4">
            <img src={product.image} alt="" className="h-24 w-24 rounded-2xl object-cover" />
            <p className="text-sm text-muted-foreground leading-relaxed">{product.short}</p>
          </div>

          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Format
            </label>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.variants.map((v, i) => (
                <button
                  key={v.label}
                  onClick={() => setVariantIdx(i)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                    i === variantIdx
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border hover:border-primary/40 text-foreground"
                  }`}
                >
                  <span className="font-medium">{v.label}</span>
                  <span className="font-serif">{v.price} DT</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Quantité
            </label>
            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="h-10 w-10 rounded-full border border-border hover:border-primary text-primary flex items-center justify-center"
                aria-label="Diminuer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[2ch] text-center font-serif text-lg text-foreground">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="h-10 w-10 rounded-full border border-border hover:border-primary text-primary flex items-center justify-center"
                aria-label="Augmenter"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom (optionnel)"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition"
            />
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Adresse de livraison (optionnel)"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition"
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-secondary/60 px-4 py-3">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="font-serif text-2xl font-semibold text-primary">{total} DT</span>
          </div>
        </div>

        <div className="p-5 border-t border-border">
          <div className="flex flex-col">
            {/* Honeypot input (hidden) */}
            <input
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              name="website"
              autoComplete="off"
              tabIndex={-1}
              className="sr-only"
              aria-hidden="true"
            />
            <button
              onClick={async () => {
                if (website) {
                  // Bot detected — silently ignore
                  return;
                }
                // If we don't have a token try to fetch one quickly
                if (!recaptchaToken) {
                  try {
                    await loadReCaptcha();
                    const token = await executeReCaptcha("quick_order");
                    setRecaptchaToken(token);
                  } catch (err) {
                    // ignore
                  }
                }

                if (!recaptchaToken) {
                  alert("Pour des raisons de sécurité, veuillez réessayer dans un instant.");
                  return;
                }

                setSending(true);
                try {
                  // Ideally: POST recaptchaToken to your server and verify with Google before completing the action.
                  window.open(waLink(message), "_blank", "noopener");
                  onClose();
                } finally {
                  setSending(false);
                }
              }}
              disabled={sending || !!website || !recaptchaToken}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-glow px-6 py-3.5 text-primary-foreground font-medium shadow-[var(--shadow-soft)] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <MessageCircle className="h-5 w-5" /> {sending ? "Envoi..." : "Envoyer sur WhatsApp"}
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Réponse dans la journée · Livraison en 24–48h
          </p>
        </div>
      </div>
    </div>
  );
}
