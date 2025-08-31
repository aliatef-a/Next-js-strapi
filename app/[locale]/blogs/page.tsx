import BlogContent from "./_components/BlogContent";
import HeroBlog from "./_components/HeroBlog";

export async function generateMetadata() {
  return {
    title: "Blog | Law Firm",
    description:
      "Explore our latest blog posts on legal and technology insights at Law Firm.",
  };
}

export default function BlogPage() {
  return (
    <main>
      <HeroBlog />
      <BlogContent />
    </main>
  );
}
