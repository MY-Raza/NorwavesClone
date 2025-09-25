import { ArrowRight } from "lucide-react";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      category: "Technology",
      date: "Jan 15, 2025",
      title: "The Future of Private 5G in Manufacturing",
      description: "Exploring how private 5G networks are revolutionizing manufacturing processes with ultra-low latency and edge computing capabilities.",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      alt: "Modern 5G network equipment and servers in a high-tech data center"
    },
    {
      id: 2,
      category: "AI & Innovation",
      date: "Jan 12, 2025",
      title: "AI-Powered Network Optimization",
      description: "How artificial intelligence is transforming network management and optimization in private 5G deployments.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      alt: "Abstract visualization of AI and machine learning networks with interconnected nodes"
    },
    {
      id: 3,
      category: "Case Study",
      date: "Jan 08, 2025",
      title: "Norway's First Private 5G Deployment",
      description: "A detailed case study of our successful private 5G implementation for a major Norwegian manufacturing company.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      alt: "Industrial IoT sensors and automation equipment in a modern manufacturing facility"
    }
  ];

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-sm font-semibold text-secondary uppercase tracking-wide mb-4" data-testid="text-blog-label">
            OUR NEWS
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6" data-testid="text-blog-title">
            Latest Blog Posts
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-blog-description">
            Stay updated with the latest insights, industry trends, and company news from the world of private 5G and network technologies.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`bg-card rounded-2xl overflow-hidden border border-border card-hover shadow-sm ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              data-testid={`card-blog-post-${post.id}`}
            >
              <img 
                src={post.image} 
                alt={post.alt}
                className="w-full h-48 object-cover"
                data-testid={`img-blog-post-${post.id}`}
              />
              <div className="p-6">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                  <span data-testid={`text-blog-category-${post.id}`}>{post.category}</span>
                  <span>•</span>
                  <span data-testid={`text-blog-date-${post.id}`}>{post.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3 hover:text-primary transition-colors">
                  <button className="text-left" data-testid={`button-blog-title-${post.id}`}>
                    {post.title}
                  </button>
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`text-blog-description-${post.id}`}>
                  {post.description}
                </p>
                <button className="text-primary font-medium hover:text-primary/80 transition-colors flex items-center" data-testid={`button-blog-read-more-${post.id}`}>
                  Read More <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors" data-testid="button-view-all-posts">
            View All Posts
          </button>
        </div>
      </div>
    </section>
  );
}
