import { useParams, Navigate } from "react-router-dom";
import { opdPages } from "@/data/seo-opd";
import SEOLabTestPage from "./SEOLabTestPage";

const OPDSEO = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = opdPages.find((p) => p.slug === slug);

  if (!data) return <Navigate to="/opd" replace />;

  return <SEOLabTestPage data={data} />;
};

export default OPDSEO;
