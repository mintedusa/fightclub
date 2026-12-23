import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Pagina nu există — FightClub Galați"
        description="Pagina solicitată nu a fost găsită pe site-ul FightClub Galați."
        path="/404"
        noindex
      />

      <div className="min-h-screen bg-dark flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-gold text-8xl font-medium mb-4">404</p>
          <h1 className="text-3xl font-medium text-white mb-3">Pagina nu există</h1>
          <p className="text-white/75 mb-8">Link-ul accesat nu a fost găsit.</p>
          <Link
            to="/"
            className="bg-gold text-dark font-medium px-8 py-3 rounded-lg hover:bg-gold-dark transition-colors inline-block"
          >
            Înapoi la pagina principală
          </Link>
        </div>
      </div>
    </>
  );
}
