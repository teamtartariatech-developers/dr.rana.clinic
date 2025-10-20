import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

export default function SEO({
  title = 'Dr Rana Dental Care - Premium Dental Services',
  description = 'Expert dental care services including RCT, dental implants, orthodontic treatment, teeth whitening, and more. Modern technology and experienced professionals for your perfect smile.',
  keywords = 'dental clinic, dentist, dental care, teeth whitening, dental implants, RCT, orthodontic treatment, teeth cleaning, dental crown, dental surgery, Dr Rana',
  canonicalUrl = 'https://drranadental.com',
  ogImage = 'https://drranadental.com/og-image.jpg',
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Dentist",
          "name": "Dr Rana Dental Care",
          "image": ogImage,
          "description": description,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Dental Street",
            "addressLocality": "City",
            "postalCode": "110001",
            "addressCountry": "IN"
          },
          "telephone": "+919876543210",
          "priceRange": "₹₹",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "09:00",
              "closes": "20:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Sunday",
              "opens": "10:00",
              "closes": "14:00"
            }
          ]
        })}
      </script>
    </Helmet>
  );
}
