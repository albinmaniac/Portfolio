import React from "react";
import BlurText from "./BlurText";

const blogs = [
  {
    title: "Understanding Django ORM",
    description:
      "A beginner-friendly explanation of how Django ORM works, including models, queries, and relationships.",
    tag: "Django",
    link: "https://docs.djangoproject.com/en/stable/topics/db/models/",
  },
  {
    title: "REST API Basics with Django REST Framework",
    description:
      "Learn how to build APIs using DRF, serializers, views, and how frontend communicates with backend.",
    tag: "API",
    link: "https://www.django-rest-framework.org/tutorial/quickstart/",
  },
  {
    title: "Authentication in Django (Login & Signup)",
    description:
      "Step-by-step guide to implementing authentication, user roles, and session handling in Django.",
    tag: "Auth",
    link: "https://docs.djangoproject.com/en/stable/topics/auth/default/",
  },
  {
    title: "Deploying Django App on Render",
    description:
      "Complete guide to deploying a Django application on Render with environment variables and production setup.",
    tag: "Deployment",
    link: "https://render.com/docs/deploy-django",
  },
];

const Blogs = () => {
  return (
    <section id="blogs" className="min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <BlurText
            text="Blogs & Concepts"
            delay={120}
            animateBy="words"
            className="text-3xl md:text-5xl font-extrabold text-pink-400 drop-shadow-[0_0_20px_rgba(139,92,246,0.7)]"
          />
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 gap-8 py-20">

          {blogs.map((blog, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] transition duration-300"
            >
              {/* Tag */}
              <span className="text-xs px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full">
                {blog.tag}
              </span>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mt-3">
                {blog.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm mt-2">
                {blog.description}
              </p>

              {/* Button */}
              <a
                href={blog.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm text-purple-400 hover:text-purple-300 transition"
              >
                Read More
                <span>→</span>
              </a>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Blogs;