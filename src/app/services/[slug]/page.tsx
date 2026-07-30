import { Suspense } from "react";
import ClientPage from "./ClientPage";
import { SERVICES_DATABASE } from "@/data/servicesData";
import { CATEGORIES_DATA } from "@/data/categoriesData";

export async function generateStaticParams() {
  const slugs = new Set(Object.keys(SERVICES_DATABASE));

  Object.values(CATEGORIES_DATA).forEach((category) => {
    category.groups.forEach((group) => {
      group.services.forEach((service) => {
        if (service.href) {
          const parts = service.href.split("/");
          const slug = parts[parts.length - 1];
          if (slug) {
            slugs.add(slug);
          }
        }
      });
    });
  });

  return Array.from(slugs).map((slug) => ({
    slug,
  }));
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-background flex items-center justify-center text-sm font-semibold text-slate-500">Loading services...</div>}>
      <ClientPage />
    </Suspense>
  );
}
