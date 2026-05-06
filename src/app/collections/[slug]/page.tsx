import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CollectionVisual from '@/components/visuals/CollectionVisual';
import ProductVisual from '@/components/visuals/ProductVisual';
import { COLLECTIONS } from '@/data/constants';
import { PRODUCTS } from '@/data/products';
import { absoluteUrl, getCollectionBySlug } from '@/lib/utils';

interface CollectionPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return COLLECTIONS.map(collection => ({ slug: collection.slug }));
}

export function generateMetadata({ params }: CollectionPageProps): Metadata {
  const collection = getCollectionBySlug(params.slug);

  if (!collection) {
    return { title: 'Collection Not Found | ALTITUDE' };
  }

  const url = absoluteUrl(`/collections/${collection.slug}`);
  const description = `${collection.name} by ALTITUDE: tall women fashion curated for women 173 cm and above with proportion-first styling.`;

  return {
    title: `${collection.name} Collection | ALTITUDE`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${collection.name} Collection | ALTITUDE`,
      description,
      url,
      siteName: 'ALTITUDE',
      type: 'website',
    },
  };
}

export default function CollectionPage({ params }: CollectionPageProps) {
  const collection = getCollectionBySlug(params.slug);

  if (!collection) notFound();

  const collectionIndex = COLLECTIONS.findIndex(item => item.id === collection.id);
  const products = PRODUCTS.filter(product => {
    if (collection.slug === 'resort-26') return ['Outerwear', 'Dresses', 'Shorts'].includes(product.category);
    if (collection.slug === 'the-everyday') return ['Tops', 'Trousers', 'Knitwear'].includes(product.category);
    if (collection.slug === 'apres-studio') return ['Workwear', 'Trousers', 'Sets'].includes(product.category);
    return ['Dresses', 'Skirts', 'Sets'].includes(product.category);
  });

  return (
    <main className="app-shell theme-dark seo-page">
      <section className="sec" style={{ paddingTop: '72px' }}>
        <Link href="/#collections" className="btn-g" style={{ marginBottom: '48px' }}>Back to Collections</Link>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, .9fr) minmax(280px, 1fr)', gap: '56px', alignItems: 'center' }}>
          <div className="piw" style={{ marginBottom: 0 }}>
            <CollectionVisual idx={collectionIndex} />
          </div>
          <div>
            <div className="sec-lbl">{collection.tag}</div>
            <h1 className="sec-ttl">{collection.name}<br /><em>for tall proportion</em></h1>
            <p className="mi-desc" style={{ marginTop: '28px' }}>
              A curated ALTITUDE edit for tall women, styled around longer lines, confident inseams, and clothing for women 173 cm and above.
            </p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--charcoal)' }}>
        <div className="sec-head au">
          <div className="sec-lbl">Collection Pieces</div>
          <h2 className="sec-ttl">Shop the<br /><em>{collection.name}</em></h2>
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
