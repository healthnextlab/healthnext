import { Link } from "react-router-dom";
import { ArrowRight, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/seo/SEOHead";
import { packagePages } from "@/data/seo-packages";

const PackagesIndex = () => {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Health Packages Islamabad | Health Next Diagnostics"
        description="Browse 21 affordable health packages at Health Next Islamabad — diabetic, cardiac, fertility, antenatal, fever & executive screening. Compare prices & book online."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Health Packages", href: "/packages" },
        ]}
        canonicalPath="/packages"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[hsl(var(--navy-dark))] via-primary to-[hsl(var(--navy-light))] py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl">
            Health Packages
          </h1>
          <p className="text-lg text-white/75 mt-4 max-w-2xl">
            Compare 21 curated health screening packages — from basic checkups to specialised cardiac, fertility, and antenatal panels. All at discounted rates.
          </p>
        </div>
      </section>

      {/* Package Cards Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packagePages.map((pkg) => {
              const savings = pkg.price && pkg.discountedPrice
                ? Math.round(((pkg.price - pkg.discountedPrice) / pkg.price) * 100)
                : null;

              return (
                <Link
                  key={pkg.slug}
                  to={`/packages/${pkg.slug}`}
                  className="group bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 flex flex-col"
                >
                  {/* Badge */}
                  {savings && (
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full">
                        <Tag className="h-3 w-3" />
                        Save {savings}%
                      </span>
                    </div>
                  )}

                  {/* Title */}
                  <h2 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                    {pkg.h1.replace(/ — .*/, "").replace(/ Package$/, " Package")}
                  </h2>

                  {/* Test count */}
                  {pkg.includedTests && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {pkg.includedTests.length} tests included
                    </p>
                  )}

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* Pricing */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-baseline gap-2">
                      {pkg.discountedPrice && (
                        <span className="text-2xl font-extrabold text-foreground">
                          PKR {pkg.discountedPrice.toLocaleString()}
                        </span>
                      )}
                      {pkg.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          PKR {pkg.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* CTA hint */}
                  <div className="flex items-center gap-1 mt-3 text-sm font-semibold text-primary">
                    View Details <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Need Help Choosing?</h2>
          <p className="text-white/75 max-w-lg mx-auto">
            Not sure which package is right for you? Call us or book an appointment and our team will recommend the best screening based on your needs.
          </p>
          <Button
            size="lg"
            onClick={() => openBooking()}
            className="bg-white text-primary hover:bg-white/90 font-bold px-10 text-base"
          >
            Book Appointment
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PackagesIndex;
