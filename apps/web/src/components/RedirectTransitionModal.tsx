import { Dialog } from './Dialog';
import { ShieldCheck, ArrowUpRight, X } from 'lucide-react';
import { storeLabel, money, type DealItem } from '../lib/deals';

interface RedirectTransitionModalProps {
  deal: DealItem | null;
  targetUrl: string | null;
  onClose: () => void;
}

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/**
 * Antes de salir hacia una tienda se muestra a dónde va la persona y que BlackFridaySV no vende.
 * Nunca redirige sola ni cambia esta pestaña: solo se abre la tienda en otra pestaña con un toque explícito (Google marca como engañosas
 * las páginas que llevan a otro sitio con cuentas regresivas).
 */
export function RedirectTransitionModal({ deal, targetUrl, onClose }: RedirectTransitionModalProps) {
  if (!deal || !targetUrl) return null;

  const store = storeLabel(deal.store);
  const host = hostnameOf(targetUrl);

  return (
    <Dialog onClose={onClose} labelledBy="redirect-modal-title" className="redirect-modal-shell">
      <div className="redirect-modal-content">
        <button type="button" className="icon-button redirect-close-btn" onClick={onClose} aria-label="Cerrar">
          <X aria-hidden="true" />
        </button>

        <div className="redirect-badge">
          <ShieldCheck aria-hidden="true" />
          <span>Vas a salir de BlackFridaySV</span>
        </div>

        <h2 id="redirect-modal-title">Esto se compra en {store}, no aquí</h2>

        <p className="redirect-product-name">{deal.title}</p>

        <div className="redirect-deal-summary">
          <div className="redirect-price-row">
            <span>Último precio que vimos en {store}:</span>
            <strong>{money(deal.currentPrice)}</strong>
          </div>
          {deal.dealScore === 'ganga_historica' && (
            <span className="redirect-verdict verdict-green">Mínimo del periodo observado en esta tienda</span>
          )}
          {deal.dealScore === 'buena_oferta' && (
            <span className="redirect-verdict verdict-green">Bajó frente a la primera captura del periodo</span>
          )}
          <span className="redirect-verdict">Confirma el precio y la disponibilidad al llegar.</span>
        </div>

        <p className="redirect-hint">
          BlackFridaySV no vende, no cobra y nunca te pedirá datos de pago. Se abrirá <strong>{host}</strong> en
          otra pestaña. Revisa que la dirección sea la de la tienda antes de pagar.
        </p>

        <div className="redirect-footer">
          <div className="redirect-footer-actions">
            <button type="button" className="btn btn-secondary redirect-cancel-btn" onClick={onClose}>
              Quedarme aquí
            </button>
            {/* Enlace normal: con noopener, window.open devuelve null aunque abra la pestaña,
                y el «respaldo» llevaba también esta pestaña a la tienda. */}
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary redirect-instant-btn"
              onClick={onClose}
              autoFocus
            >
              Abrir {host}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
