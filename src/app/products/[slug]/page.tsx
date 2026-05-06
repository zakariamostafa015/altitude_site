import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductVisual from '@/components/visuals/ProductVisual';
import Stars from '@/components/visuals/Stars';
import ProductSeoActions from '@/components/ui/ProductSeoActions';
import ProductReviewsPanel from '@/components/ui/ProductReviewsPanel';
import { PRODUCTS } from '@/data/products';
import { REVIEWS } from '@/data/reviews';
import { absoluteUrl, avgRating, getProductBySlug, stockLevel } from '@/lib/utils';

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return PRODUCTS.map(product => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product Not Found | ALTITUDE',
    };
  }

  const url = absoluteUrl(`/products/${product.slug}`);

  return {
    title: `${product.seoTitle} | ALTITUDE`,
    description: product.seoDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${product.name} | ALTITUDE`,
      description: product.seoDescription,
      url,
      siteName: 'ALTITUDE',
      type: 'website',
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) notFound();

  const reviews = REVIEWS[product.id] || [];
  const rating = avgRating(product.id);
  const totalStock = product.sizes.reduce((sum, size) => sum + (stockLevel(product, size) || 0), 0);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.seoDescription,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: 'ALTITUDE',
    },
    sku: `ALT-${product.id}`,
    url: absoluteUrl(`/products/${product.slug}`),
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: totalStock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: absoluteUrl(`/products/${product.slug}`),
    },
    ...(rating ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: rating,
        reviewCount: reviews.length,
      },
    } : {}),
    review: reviews.map(review => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
      },
      reviewBody: review.text,
      datePublished: review.date,
    })),
  };

  const related = PRODUCTS.filter(item => item.category === product.category && item.id !== product.id).slice(0, 3);

  return (
    <main className="app-shell theme-dark seo-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="sec" style={{ paddingTop: '64px' }}>
        <Link href="/#shop" className="btn-g" style={{ marginBottom: '48px' }}>Back to Shop</Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(280px, 520px)', gap: '56px', alignItems: 'start' }}>
          <div className="piw" style={{ marginBottom: 0 }}>
            <div className="pi">
              <ProductVisual product={product} index={product.id - 1} />
            </div>
            {product.badge && <span className="pbadge">{product.badge}</span>}
          </div>

          <div className="mi" style={{ position: 'sticky', top: '40px' }}>
            <div className="mi-tag">{product.category} / Tall Women 173 cm+</div>
            <h1 className="mi-name" style={{ fontSize: 'clamp(42px, 6vw, 76px)' }}>{product.name}</h1>
            {rating && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Stars rating={parseFloat(rating)} size={14} />
                <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>{rating} / {reviews.length} reviews</span>
              </div>
            )}
            <div className="mi-price">
              {product.oldPrice && <span style={{ fontSize: '18px', color: 'var(--text-dim)', textDecoration: 'line-through', marginRight: '12px' }}>${product.oldPrice}</span>}
              ${product.price}
            </div>
            <p className="mi-desc">{product.seoDescription}</p>
            <div className="fit-chip strong">{product.fitNote}</div>
            <div className="fit-tags">
              {product.tallFitTags.map(tag => <span key={tag}>{tag}</span>)}
            </div>

            <ProductSeoActions product={product} />
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--charcoal)' }}>
        <div className="sec-head au">
          <div className="sec-lbl">Tall Fit Notes</div>
          <h2 className="sec-ttl">Made for the <em>full length</em></h2>
        </div>
        <div className="fs" style={{ padding: 0 }}>
          {[
            ['173 cm+ Pattern', 'Cut from tall-first proportions before grading begins.'],
            ['Length Type', product.lengthType],
            ['Sleeve / Torso', `${product.sleeveFit}. ${product.torsoFit}.`],
            ['Fabric / Care', product.fabricCare],
            ['Shipping / Returns', product.shippingReturns],
            ['Tall Search Match', `${product.name} supports searches like tall women ${product.category.toLowerCase()} and clothing for women 173 cm and above.`],
          ].map(([title, body]) => (
            <div key={title} className="fi">
              <div className="fi-ttl">{title}</div>
              <div className="fi-desc">{body}</div>
            </div>
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="sec">
          <div className="sec-head au">
            <div className="sec-lbl">Fit Reviews</div>
            <h2 className="sec-ttl">Length notes from<br /><em>tall shoppers</em></h2>
          </div>
          <ProductReviewsPanel reviews={reviews} />
        </section>
      )}

      {related.length > 0 && (
        <section className="sec" style={{ background: 'var(--charcoal)' }}>
          <div className="sec-head au">
            <div className="sec-lbl">More {product.category}</div>
            <h2 className="sec-ttl">Keep building<br /><em>the proportion</em></h2>
          </div>
          <div className="pg">
            {related.map(item => (
              <Link key={item.id} href={`/products/${item.slug}`} className="pc" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="piw">
                  <div className="pi"><ProductVisual product={item} index={item.id - 1} /></div>
                  {item.badge && <span className="pbadge">{item.badge}</span>}
                </div>
                <div className="pname">{item.name}</div>
                <div className="pprice">${item.price}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
