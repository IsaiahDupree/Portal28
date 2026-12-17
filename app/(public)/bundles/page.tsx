import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Bundles | Portal28 Academy",
  description: "Explore curated Portal28 Academy course bundles.",
  alternates: { canonical: "/bundles" },
};

import { supabaseServer } from "@/lib/supabase/server";
import BundleCard from "@/components/offers/BundleCard";

export default async function BundlesPage() {
  const supabase = supabaseServer();

  const { data: bundles } = await supabase
    .from("offers")
    .select("*")
    .eq("kind", "bundle")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  // Fetch all course details for bundles
  const bundlesWithCourses = await Promise.all(
    (bundles ?? []).map(async (bundle: any) => {
      const payload = bundle.payload ?? {};
      const courseIds = payload.courseIds ?? [];

      if (courseIds.length === 0) {
        return { ...bundle, courses: [] };
      }

      const { data: courses } = await supabase
        .from("courses")
        .select("id,title,slug,description")
        .in("id", courseIds);

      return { ...bundle, courses: courses ?? [] };
    })
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Course Bundles</h1>
        <p className="text-muted-foreground mt-2">
          Get more value with our carefully curated course bundles
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {bundlesWithCourses.map((bundle: any) => {
          return (
            <BundleCard
              key={bundle.key}
              offerKey={bundle.key}
              title={bundle.title}
              subtitle={bundle.subtitle}
              priceLabel={bundle.price_label}
              compareAtLabel={bundle.compare_at_label}
              courses={bundle.courses}
              bullets={bundle.bullets ?? []}
              badge={bundle.badge}
              ctaText={bundle.cta_text}
            />
          );
        })}
      </div>

      {bundlesWithCourses.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No bundles available at the moment.
        </div>
      )}
    </div>
  );
}
