import { Helmet } from "react-helmet-async";

export default function PageMetadata({ title }) {
  return (
    <Helmet>
      <title>{title}</title>
    </Helmet>
  );
}
