import { useParams, Navigate } from "react-router-dom";
import { imagingPages } from "@/data/seo-imaging";
import SEOLabTestPage from "./SEOLabTestPage";

const ImagingSEO = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = imagingPages.find((p) => p.slug === slug);

  if (!data) return <Navigate to="/services/radiology" replace />;

  return <SEOLabTestPage data={data} />;
};

export default ImagingSEO;
