import type { Product } from "@prisma/client";

interface Props { product: Product; }

export function SustainabilityBlock({ product }: Props) {
  return (
    <div className="card p-6 bg-forest-50 border-forest-100">
      <h2 className="font-serif text-xl font-semibold mb-4">Nachhaltigkeit & Zertifizierungen</h2>
      {/*
        IMPORTANT: Only display eco-labels/certifications that are officially licensed
        for this product. Do not use EU organic leaf logo without verified eligibility.
        Legal review required.
      */}
      {product.sustainableClaims.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {product.sustainableClaims.map((c) => (
            <span key={c} className="badge-eco">{c}</span>
          ))}
        </div>
      )}
      {product.certifications.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Zertifizierungen</p>
          <div className="flex flex-wrap gap-2">
            {product.certifications.map((cert) => (
              <span key={cert} className="inline-flex items-center rounded-full bg-white border border-forest-200 px-3 py-1 text-xs font-medium text-forest-700">
                ✓ {cert}
              </span>
            ))}
          </div>
        </div>
      )}
      {product.producerStory && (
        <p className="mt-4 text-sm text-gray-600 leading-relaxed">{product.producerStory}</p>
      )}
    </div>
  );
}
