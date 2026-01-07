import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Organic Product eCommerce Website",
    description:
      "A full-stack MERN eCommerce platform for browsing, adding to cart, and purchasing organic products online with secure user authentication and checkout.",
    image: "https://i.postimg.cc/MKfTY3Wn/Screenshot-2025-07-02-at-12-57-14.png",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    status: "Completed",
    highlights: [
      "Product listing and shopping cart functionality",
      "Secure user authentication and checkout",
      "Responsive UI design with Tailwind CSS",
      "Clean code structure and API integration",
    ],
    githubUrl: "https://github.com/jimohmariam/Organic-Product.git",
    detailsUrl: "#",
  },

  {
    title: "Ecommerce Website",
    description:
      "A MERN stack eCommerce site with multiple product categories, search, and checkout functionality, fully developed from scratch.",
    image: "https://i.postimg.cc/J0YSSGGH/Screenshot-2026-01-06-at-21-36-06.png",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    status: "Completed",
    highlights: [
      "Multi-category product management",
      "Search and filter functionality",
      "Shopping cart and checkout workflow",
      "Custom backend API built with Express and MongoDB",
    ],
    githubUrl: "https://github.com/jimohmariam/E-commerce-store.git",
    detailsUrl: "#",
  },

  {
    title: "Resume Builder Website",
    description:
      "A MERN stack application that allows users to create, edit, and download professional resumes with a modern and intuitive interface.",
    image: "https://i.postimg.cc/TwnLQkjj/Screenshot-2025-05-02-at-12-56-46.png",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    highlights: [
      "Dynamic resume creation and editing",
      "Live preview of resumes",
      "Responsive and modern UI",
      "Smooth animations with Framer Motion",
    ],
    githubUrl: "https://github.com/jimohmariam/ResumeBuilder.git",
    detailsUrl: "#",
  },

  {
    title: "Blogging Platform",
    description:
      "A MERN stack blogging platform that enables users to create, edit, and read posts with authentication and commenting features.",
    image: "https://i.postimg.cc/Y0vpscbF/Screenshot-2026-01-06-at-21-17-32.png",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    status: "Completed",
    highlights: [
      "Full CRUD functionality for blog posts",
      "User authentication and authorization",
      "Commenting system for posts",
      "Responsive frontend design",
    ],
    githubUrl: "https://github.com/jimohmariam/Document-Box.git",
    detailsUrl: "#",
  },

  {
    title: "Data Management Website",
    description:
      "A MERN stack data management system for storing, updating, and organizing records efficiently with secure backend operations.",
    image: "https://i.postimg.cc/TPW0Nj1Y/Screenshot-2026-01-06-at-19-13-29.png",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    status: "Completed",
    highlights: [
      "Full CRUD functionality for data records",
      "Search and filter records",
      "Secure backend with Express and MongoDB",
      "Responsive and clean frontend design",
    ],
    githubUrl: "https://github.com/jimohmariam/Data-Manager.git",
    detailsUrl: "#",
  },

  {
    title: "Real Estate Listing Platform",
    description:
      "A MERN stack real estate platform where users can browse properties, view details, and contact agents with a robust backend and responsive design.",
    image: "https://i.postimg.cc/ZRtZBL2H/Screenshot-2026-01-06-at-19-07-13.png",
    technologies: ["React", "Node.js", "MongoDB", "Express", "CSS"],
    status: "Completed",
    highlights: [
      "Property listing and detail pages",
      "Search and filter by location and type",
      "Backend property management system",
      "Responsive frontend for users",
    ],
    githubUrl: "https://github.com/jimohmariam/RealEstate.git",
    detailsUrl: "#",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A showcase of my recent work and development projects
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden card-gradient border-border/50 hover:border-primary/30 transition-smooth group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-6xl opacity-20">🚀</div>
                </div>
                {/* Status */}
                <div className="absolute top-4 right-4">
                  <Badge
                    variant={project.status === "Completed" ? "default" : "secondary"}
                    className={project.status === "Completed" ? "bg-accent text-accent-foreground" : ""}
                  >
                    {project.status}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies?.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-sm font-medium text-primary">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.highlights?.slice(0, 3).map((highlight, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1 h-1 rounded-full bg-accent" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a href={project.detailsUrl} target="_blank" rel="noopener noreferrer">
                      View Details
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call-to-Action */}
        <div className="text-center mt-16">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border/30">
            <h3 className="text-xl font-semibold mb-4">Interested in seeing more?</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              I'm constantly working on new projects and learning new technologies.
              Check out my GitHub for the latest updates.
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" asChild>
                <a href="https://github.com/yourgithub" target="_blank" rel="noopener noreferrer">
                  Visit GitHub
                </a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="/resume.pdf" download>
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
