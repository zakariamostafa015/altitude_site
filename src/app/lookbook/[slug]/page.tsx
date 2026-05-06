import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LookbookVisual from '@/components/visuals/LookbookVisual';
import ProductVisual from '@/components/visuals/ProductVisual';
import { LOOKBOOK } from '@/data/constants';
import { Product, PRODUCTS } from '@/data/products';
import { absoluteUrl, getLookbookBySlug } from '@/lib/utils';

interface LookbookPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return LOOKBOOK.map(look => ({ slug: look.slug }));
}

export function generateMetadata({ params }: LookbookPageProps): Metadata {
  const look = getLookbookBySlug(params.slug);

  if (!look) {
    return { title: 'Lookbook Not Found | ALTITUDE' };
  }

  const url = absoluteUrl(`/lookbook/${look.slug}`);
  const description = `${look.title}: a tall women lookbook by ALTITUDE, styled for longer proportions, long inseams, and clothing for women 173 cm and above.`;

  return {
    title: `${look.title} Lookbook | ALTITUDE`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${look.title} Lookbook | ALTITUDE`,
      description,
      url,
      siteName: 'ALTITUDE',
      type: 'article',
    },
  };
}

export default function LookbookPage({ params }: LookbookPageProps) {
  const look = getLookbookBySlug(params.slug);

  if (!look) notFound();

  const products = look.products
    .map(id => PRODUCTS.find(product => product.id === id))
    .filter((product): product is Product => Boolean(product));

  return (
    <main className="app-shell theme-dark seo-page">
      <section className="sec" style={{ paddingTop: '72px' }}>
        <Link href="/#lookbook" className="btn-g" style={{ marginBottom: '48px' }}>Back to Lookbook</Link>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, .9fr) minmax(280px, 1fr)', gap: '56px', alignItems: 'center' }}>
          <div className="lb-c" style={{ minHeight: '620px' }}>
            <div className="lb-bg"><LookbookVisual look={look} /></div>
            <div className="lb-ov" />
          </div>
          <div>
            <div className="sec-lbl">{look.mood}</div>
            <h1 className="sec-ttl">{look.title}<br /><em>at full height</em></h1>
            <p className="mi-desc" style={{ marginTop: '28px' }}>
              A styled ALTITUDE story for tall women, built around long inseam trousers, true maxi lengths, and polished clothing for women 173 cm and above.
            </p>
            <div className="lb-pal" style={{ marginTop: '24px' }}>
              {look.palette.map((color, index) => <div key={`${color}-${index}`} className="pal-d" style={{ background: color, border: '1px solid rgba(255,255,255,.1)' }} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--charcoal)' }}>
        <div className="sec-head au">
          <div className="sec-lbl">Styled Pieces</div>
          <h2 className="sec-ttl">Shop this<br /><em>look</em></h2>
        </div>
        <div className="pg">
          {products.map(product => (
            <Link key={product.id} href={`/products/${product.slug}`} className="pc" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="piw">
                <div className="pi"><ProductVisual product={product} index={product.id - 1} /></div>
                {product.badge && <span className="pbadge">{product.badge}</span>}
              </div>
              <div className="pname">{product.name}</div>
              <div className="pprice">${product.price}</div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
