import { useParams, Navigate } from "react-router-dom";
import { labTestPages } from "@/data/seo-lab-tests";
import SEOLabTestPage from "./SEOLabTestPage";

const LabTestSEO = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = labTestPages.find((p) => p.slug === slug);

  if (!data) return <Navigate to="/services/pathology" replace />;

  return <SEOLabTestPage data={data} />;
};

export default LabTestSEO;
