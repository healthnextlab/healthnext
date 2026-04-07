import { useParams, Navigate } from "react-router-dom";
import { packagePages } from "@/data/seo-packages";
import SEOPackagePage from "./SEOPackagePage";

const PackageSEO = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = packagePages.find((p) => p.slug === slug);

  if (!data) return <Navigate to="/services/pathology" replace />;

  return <SEOPackagePage data={data} />;
};

export default PackageSEO;
