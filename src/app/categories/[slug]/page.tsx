import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductVisual from '@/components/visuals/ProductVisual';
import { CATEGORIES } from '@/data/constants';
import { absoluteUrl, getCategoryBySlug, getProductsByCategorySlug } from '@/lib/utils';

interface CategoryPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return CATEGORIES.filter(category => category.slug !== 'all').map(category => ({ slug: category.slug }));
}

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const category = getCategoryBySlug(params.slug);

  if (!category || category.slug === 'all') {
    return { title: 'Category Not Found | ALTITUDE' };
  }

  const url = absoluteUrl(`/categories/${category.slug}`);
  const description = `Shop ${category.name.toLowerCase()} for tall women, designed for women 173 cm and above with longer proportions and fit confidence.`;

  return {
    title: `Tall Women ${category.name} | ALTITUDE`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `Tall Women ${category.name} | ALTITUDE`,
      description,
      url,
      siteName: 'ALTITUDE',
      type: 'website',
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category || category.slug === 'all') notFound();

  const products = getProductsByCategorySlug(category.slug);

  return (
    <main className="app-shell theme-dark seo-page">
      <section className="sec" style={{ paddingTop: '72px' }}>
        <Link href="/#shop" className="btn-g" style={{ marginBottom: '48px' }}>Back to Shop</Link>
        <div className="sec-head au">
          <div className="sec-lbl">Tall Category</div>
          <h1 className="sec-ttl">Tall women<br /><em>{category.name}</em></h1>
        </div>
        <p className="mi-desc" style={{ maxWidth: '640px', marginBottom: '48px' }}>
          Shop {category.name.toLowerCase()} designed for clothing for women 173 cm and above, with longer lines, better proportion, and ALTITUDE's tall-first fit language.
        </p>

        <div className="pg">
          {products.map(product => (
            <Link key={product.id} href={`/products/${product.slug}`} className="pc" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="piw">
                <div className="pi"><ProductVisual product={product} index={product.id - 1} /></div>
                {product.badge && <span className="pbadge">{product.badge}</span>}
              </div>
              <div className="pname">{product.name}</div>
              <div className="pmeta">
                <span className="pprice">${product.price}</span>
                <span style={{ fontSize: '9px', color: 'var(--text-dim)' }}>{product.sizes.slice(0, 3).join(' / ')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
