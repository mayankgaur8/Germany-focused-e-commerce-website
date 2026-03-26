import { PrismaClient, ProductType, PackagingCategory } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Grüne Markt database...");

  // --- Tax classes ---
  const vat19 = await prisma.taxClass.upsert({
    where: { id: "tax-19" },
    update: {},
    create: { id: "tax-19", name: "Standard 19%", rate: 0.19, description: "Regelsteuersatz §12 UStG — bitte mit Steuerberater prüfen" },
  });

  const vat7 = await prisma.taxClass.upsert({
    where: { id: "tax-7" },
    update: {},
    create: { id: "tax-7", name: "Ermäßigt 7%", rate: 0.07, description: "Ermäßigter Steuersatz §12 Abs. 2 UStG (z.B. Lebensmittel) — bitte mit Steuerberater prüfen" },
  });

  // --- Admin user ---
  const adminHash = await bcrypt.hash("Admin1234!", 12);
  await prisma.user.upsert({
    where: { email: "admin@gruenemarkt.de" },
    update: {},
    create: {
      email: "admin@gruenemarkt.de",
      name: "Admin",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  // --- Categories ---
  const catHome = await prisma.category.upsert({
    where: { slug: "sustainable-home" },
    update: {},
    create: { name: "Nachhaltiges Heim", slug: "sustainable-home", description: "Zero-Waste Reinigung und Haushaltsprodukte", sortOrder: 1 },
  });

  const catCare = await prisma.category.upsert({
    where: { slug: "personal-care" },
    update: {},
    create: { name: "Körperpflege", slug: "personal-care", description: "Naturkosmetik ohne Plastik", sortOrder: 2 },
  });

  const catFood = await prisma.category.upsert({
    where: { slug: "food-beverages" },
    update: {},
    create: { name: "Lebensmittel & Getränke", slug: "food-beverages", description: "Bio-Lebensmittel und regionale Spezialitäten", sortOrder: 3 },
  });

  const catGift = await prisma.category.upsert({
    where: { slug: "gift-boxes" },
    update: {},
    create: { name: "Geschenkboxen", slug: "gift-boxes", description: "Kuratierte Nachhaltigkeits-Geschenkboxen", sortOrder: 4 },
  });

  // --- Producers ---
  const producerBio = await prisma.producer.upsert({
    where: { slug: "bergbauer-allgaeu" },
    update: {},
    create: {
      name: "Bergbauer Allgäu",
      slug: "bergbauer-allgaeu",
      bio: "Familiengeführter Demeter-Betrieb im Allgäu seit 1987.",
      story: "Wir bewirtschaften 45 Hektar nach strengsten Demeter-Richtlinien. Unsere Produkte kommen direkt vom Hof — ohne Zwischenhändler.",
      region: "Allgäu",
      country: "DE",
      certifications: ["Demeter", "EU Bio"],
    },
  });

  const producerClean = await prisma.producer.upsert({
    where: { slug: "cleaneco-gmbh" },
    update: {},
    create: {
      name: "CleanEco GmbH",
      slug: "cleaneco-gmbh",
      bio: "Berliner Start-up für hochkonzentrierte, plastikfreie Reinigungsmittel.",
      story: "Gegründet 2019 mit dem Ziel, Einwegplastik im Haushalt zu eliminieren. Unsere Konzentrate reduzieren den Transportaufwand um 90%.",
      region: "Berlin",
      country: "DE",
      certifications: ["Blauer Engel", "EMAS"],
    },
  });

  // --- Supplier ---
  const supplier = await prisma.supplier.upsert({
    where: { id: "sup-eu-01" },
    update: {},
    create: {
      id: "sup-eu-01",
      name: "EcoDistrib Europe",
      contactEmail: "orders@ecodistrib.eu",
      country: "DE",
      isEuBased: true,
      dropshippingEnabled: true,
      leadTimeDays: 3,
      responsibleEconomicOperator: true,
    },
  });

  // --- Direct products ---
  const p1 = await prisma.product.upsert({
    where: { slug: "reinigungs-konzentrat-citrus" },
    update: {},
    create: {
      name: "Reinigungs-Konzentrat Citrus",
      slug: "reinigungs-konzentrat-citrus",
      shortDesc: "50ml Konzentrat ergibt 5 Liter gebrauchsfertigen Allzweckreiniger",
      description: "Hochkonzentrierter Allzweckreiniger auf pflanzlicher Basis. Eine Flasche ersetzt 10 Einweg-Plastikflaschen. Biologisch abbaubar, phosphatfrei, vegan.",
      productType: ProductType.DIRECT,
      priceGross: 8.90,
      taxClassId: vat19.id,
      categoryId: catHome.id,
      producerId: producerClean.id,
      supplierId: supplier.id,
      sku: "CLEAN-CITRUS-50ML",
      stock: 150,
      isFeatured: true,
      isBestSeller: true,
      sustainableClaims: ["Plastikfrei", "Biologisch abbaubar", "Konzentrat", "Vegan"],
      certifications: ["Blauer Engel"],
      countryOfOrigin: "DE",
      packagingCategory: PackagingCategory.SALES_PACKAGING,
      lucidRequired: true,
      isFood: false,
      images: {
        create: [{ url: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600", altText: "Reinigungs-Konzentrat Citrus", isPrimary: true, sortOrder: 0 }],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "nachfuell-spray-flasche-500ml" },
    update: {},
    create: {
      name: "Nachfüll-Sprühflasche 500ml",
      slug: "nachfuell-spray-flasche-500ml",
      shortDesc: "Robuste Glasflasche mit Sprühkopf aus recyceltem Kunststoff",
      description: "Langlebige Glassprühflasche für unsere Reinigungskonzentrate. Wiederverwendbar, spülmaschinengeeignet, 10+ Jahre haltbar.",
      productType: ProductType.DIRECT,
      priceGross: 12.50,
      taxClassId: vat19.id,
      categoryId: catHome.id,
      producerId: producerClean.id,
      sku: "BOTTLE-GLASS-500",
      stock: 80,
      isFeatured: true,
      sustainableClaims: ["Glas", "Wiederverwendbar", "Langlebig"],
      certifications: [],
      countryOfOrigin: "DE",
      packagingCategory: PackagingCategory.SALES_PACKAGING,
      lucidRequired: false,
      isFood: false,
      images: {
        create: [{ url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600", altText: "Glassprühflasche", isPrimary: true, sortOrder: 0 }],
      },
    },
  });

  // --- Food product ---
  const p3 = await prisma.product.upsert({
    where: { slug: "bio-honig-allgaeu-500g" },
    update: {},
    create: {
      name: "Bio-Honig Allgäu 500g",
      slug: "bio-honig-allgaeu-500g",
      shortDesc: "Kaltgeschleuderter Wildblütenhonig vom Demeter-Betrieb",
      description: "Unser Wildblütenhonig stammt von unseren Bienenstöcken im Allgäu. Kaltgeschleudert, nicht gefiltert, Demeter-zertifiziert. Enthält naturgemäß Pollen und geringe Mengen Wachs.",
      productType: ProductType.DIRECT,
      priceGross: 11.90,
      taxClassId: vat7.id,
      categoryId: catFood.id,
      producerId: producerBio.id,
      sku: "HONIG-WILDBL-500G",
      stock: 60,
      isFeatured: true,
      isBestSeller: false,
      isSubscribable: true,
      sustainableClaims: ["Demeter", "Regional", "Rohkostqualität"],
      certifications: ["Demeter", "EU Bio"],
      countryOfOrigin: "DE",
      isFood: true,
      ingredients: "Wildblütenhonig (100%). Kann Spuren von anderen Honigarten enthalten.",
      allergens: [],
      storageInstructions: "Kühl und trocken lagern, vor direktem Sonnenlicht schützen.",
      bestBeforeNote: "Mindesthaltbarkeitsdatum aufgedruckt auf dem Gläserboden.",
      packagingCategory: PackagingCategory.SALES_PACKAGING,
      lucidRequired: true,
      withdrawalExemptionNote: "Lebensmittel — bitte prüfen, ob Widerrufsrecht ausgeschlossen ist. Rechtliche Prüfung erforderlich.",
      images: {
        create: [{ url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600", altText: "Bio-Honig", isPrimary: true, sortOrder: 0 }],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "bio-kraeutertee-bergwiese-50g" },
    update: {},
    create: {
      name: "Bio-Kräutertee Bergwiese 50g",
      slug: "bio-kraeutertee-bergwiese-50g",
      shortDesc: "Handgepflückter Kräutertee aus dem Allgäu — Kamille, Minze, Johanniskraut",
      description: "Aromatischer Kräutertee aus kontrolliert biologischem Anbau. Handgeerntet in kleinen Mengen für maximale Qualität.",
      productType: ProductType.DIRECT,
      priceGross: 7.50,
      taxClassId: vat7.id,
      categoryId: catFood.id,
      producerId: producerBio.id,
      sku: "TEE-BERGWIESE-50G",
      stock: 90,
      isFeatured: false,
      isSubscribable: true,
      sustainableClaims: ["Bio", "Handgepflückt", "Regional"],
      certifications: ["EU Bio"],
      countryOfOrigin: "DE",
      isFood: true,
      ingredients: "Kamille*, Pfefferminze*, Johanniskraut*, Melisse*. *aus kontrolliert biologischem Anbau.",
      allergens: [],
      storageInstructions: "Trocken und lichtgeschützt lagern.",
      bestBeforeNote: "Mindesthaltbarkeitsdatum aufgedruckt.",
      packagingCategory: PackagingCategory.SALES_PACKAGING,
      lucidRequired: true,
      images: {
        create: [{ url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600", altText: "Bio-Kräutertee", isPrimary: true, sortOrder: 0 }],
      },
    },
  });

  // --- Affiliate product ---
  await prisma.affiliateProduct.upsert({
    where: { slug: "binchotan-wasserfilter" },
    update: {},
    create: {
      name: "Binchotan Aktivkohle Wasserfilter",
      slug: "binchotan-wasserfilter",
      description: "Natürlicher Wasserfilter aus japanischem Binchotan-Holzkohle. Filtert Chlor und verbessert den Geschmack.",
      partnerName: "NatureWater DE",
      externalUrl: "https://example-partner.de/binchotan?ref=gruene-markt",
      commissionRate: 0.08,
      disclosure: "Affiliate-Link: Wir erhalten eine Provision für Käufe über diesen Link. Dir entstehen keine Mehrkosten.",
      isActive: true,
      sortOrder: 1,
    },
  });

  await prisma.affiliateProduct.upsert({
    where: { slug: "bambus-zahnbuerste-4er-set" },
    update: {},
    create: {
      name: "Bambus-Zahnbürste 4er-Set",
      slug: "bambus-zahnbuerste-4er-set",
      description: "Kompostierbare Zahnbürsten aus FSC-zertifiziertem Bambus mit Nylonborsten.",
      partnerName: "BambooLife EU",
      externalUrl: "https://example-bamboo.de/?ref=gruene-markt",
      commissionRate: 0.10,
      disclosure: "Affiliate-Link: Wir erhalten eine Provision für Käufe über diesen Link.",
      isActive: true,
      sortOrder: 2,
    },
  });

  // --- Dropship product ---
  await prisma.product.upsert({
    where: { slug: "bienenwachs-klaerfolie-3er" },
    update: {},
    create: {
      name: "Bienenwachs-Klarsichtfolie 3er-Pack",
      slug: "bienenwachs-klaerfolie-3er",
      shortDesc: "Wiederverwendbare Bienenwachsfolie als Alufolie-Ersatz",
      description: "Plastikfreie Alternative zu Frischhaltefolie. Aus Bio-Baumwolle, Bienenwachs und Jojoba-Öl. EU-hergestellt, kompostierbar.",
      productType: ProductType.DROPSHIP,
      priceGross: 15.90,
      taxClassId: vat19.id,
      categoryId: catHome.id,
      supplierId: supplier.id,
      sku: "BEESWAX-WRAP-3PK",
      stock: 40,
      isFeatured: true,
      sustainableClaims: ["Plastikfrei", "Kompostierbar", "Wiederverwendbar"],
      certifications: [],
      countryOfOrigin: "EU",
      euOnlyShipping: true,
      isFood: false,
      packagingCategory: PackagingCategory.SALES_PACKAGING,
      lucidRequired: true,
      images: {
        create: [{ url: "https://images.unsplash.com/photo-1542601906897-eaf54b86ccb5?w=600", altText: "Bienenwachsfolie", isPrimary: true, sortOrder: 0 }],
      },
    },
  });

  // --- Gift box ---
  await prisma.product.upsert({
    where: { slug: "bio-geschenkbox-wellness" },
    update: {},
    create: {
      name: "Bio-Geschenkbox Wellness",
      slug: "bio-geschenkbox-wellness",
      shortDesc: "Kuratierte Box mit 4 nachhaltigen Pflegeprodukten — perfekt zum Verschenken",
      description: "Enthält: Bio-Honig 250g, Kräutertee 25g, festes Shampoo & natürlichen Lippenbalsam. Liebevoll verpackt in einer wiederverwendbaren Geschenkbox.",
      productType: ProductType.DIRECT,
      priceGross: 34.90,
      taxClassId: vat19.id,
      categoryId: catGift.id,
      sku: "GIFT-WELLNESS-01",
      stock: 25,
      isFeatured: true,
      isGiftBoxItem: true,
      sustainableClaims: ["Nachhaltig verpackt", "Bio-Zutaten", "Wiederverwendbare Box"],
      certifications: [],
      countryOfOrigin: "DE",
      isFood: false,
      packagingCategory: PackagingCategory.SALES_PACKAGING,
      lucidRequired: true,
      images: {
        create: [{ url: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600", altText: "Wellness Geschenkbox", isPrimary: true, sortOrder: 0 }],
      },
    },
  });

  // --- Blog posts ---
  await prisma.blogPost.upsert({
    where: { slug: "nachfuellkonzentrate-guide" },
    update: {},
    create: {
      title: "Warum Nachfüllkonzentrate die bessere Wahl sind",
      slug: "nachfuellkonzentrate-guide",
      excerpt: "Wie du mit Reinigungskonzentraten bis zu 90% Plastik einsparst — und dabei noch Geld sparst.",
      content: "Nachfüllkonzentrate sind eine der einfachsten Möglichkeiten, den Haushalt nachhaltiger zu gestalten...\n\n[Vollständiger Artikel folgt]",
      tags: ["Haushalt", "Zero Waste", "Ratgeber"],
      isPublished: true,
      publishedAt: new Date("2025-11-01"),
      authorName: "Grüne Markt Team",
      coverImageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800",
    },
  });

  await prisma.blogPost.upsert({
    where: { slug: "bio-siegel-erklaert" },
    update: {},
    create: {
      title: "Bio-Siegel in Deutschland: Was bedeuten sie wirklich?",
      slug: "bio-siegel-erklaert",
      excerpt: "EU-Bio-Logo, Demeter, Bioland — wir erklären, welche Siegel welche Standards garantieren.",
      content: "In Deutschland gibt es über 30 verschiedene Bio- und Nachhaltigkeitssiegel...\n\n[Vollständiger Artikel folgt]\n\nHINWEIS: Bio-Siegelaussagen nur für zertifizierte Produkte verwenden. Rechtliche Prüfung erforderlich.",
      tags: ["Bio", "Siegel", "Aufklärung"],
      isPublished: true,
      publishedAt: new Date("2025-11-15"),
      authorName: "Grüne Markt Team",
      coverImageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800",
    },
  });

  // --- Compliance settings ---
  const complianceEntries = [
    { key: "lucid_registration_number", value: "[EINTRAGEN nach Registrierung bei verpackungsregister.org]", notes: "Pflichtfeld nach VerpackG — vor Livegang ausfüllen" },
    { key: "oss_registration_number", value: "[EINTRAGEN nach Registrierung beim BZSt]", notes: "EU OSS für grenzüberschreitende B2C-Verkäufe" },
    { key: "vat_number", value: "[EINTRAGEN: DE-Nummer]", notes: "Umsatzsteuer-IdNr. gemäß §27a UStG" },
    { key: "dual_system_provider", value: "[EINTRAGEN: z.B. Der Grüne Punkt, Reclay, Landbell]", notes: "Duales System für Verpackungen" },
  ];

  for (const entry of complianceEntries) {
    await prisma.complianceSetting.upsert({
      where: { key: entry.key },
      update: {},
      create: entry,
    });
  }

  console.log("✅ Seeding complete!");
  console.log("⚠️  IMPORTANT: Before going live, complete all compliance placeholder fields.");
  console.log("    - LUCID registration: verpackungsregister.org");
  console.log("    - OSS registration: bzst.de");
  console.log("    - Legal pages: consult a German lawyer");
  console.log("    - VAT rates: verify with a Steuerberater");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
