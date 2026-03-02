"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardTwentySeven from "@/components/sections/feature/FeatureCardTwentySeven";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Sparkles, User, Lightbulb, Zap, Award, MessageSquare } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="aurora"
      cardStyle="gradient-mesh"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Portfolio"
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Work", id: "work" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get Started",            href: "#contact"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Creative Professional Showcasing Excellence"
          description="Welcome to my portfolio. I craft compelling digital experiences with thoughtful design and strategic implementation. Explore my work and discover what I can bring to your next project."
          tag="Portfolio"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View My Work", href: "#work" },
            { text: "Let's Talk", href: "#contact" }
          ]}
          buttonAnimation="blur-reveal"
          background={{ variant: "aurora" }}
          carouselItems={[
            {
              id: "1",              imageSrc: "http://img.b2bpic.net/free-photo/elegant-cozy-office-lifestyle_23-2149636247.jpg?_wi=1",              imageAlt: "portfolio professional workspace creative"
            },
            {
              id: "2",              imageSrc: "http://img.b2bpic.net/free-photo/professional-asian-businesswoman-working-her-office-via-laptop_7861-1636.jpg?_wi=1",              imageAlt: "designer working desk modern"
            },
            {
              id: "3",              imageSrc: "http://img.b2bpic.net/free-photo/people-studying-hard-table_23-2147656357.jpg?_wi=1",              imageAlt: "creative project team collaboration"
            },
            {
              id: "4",              imageSrc: "http://img.b2bpic.net/free-photo/young-coworkers-sharing-concepts-together_329181-19755.jpg?_wi=1",              imageAlt: "innovation brainstorm ideas meeting"
            },
            {
              id: "5",              imageSrc: "http://img.b2bpic.net/free-photo/asian-female-developer-coding-cloud-computing-applications-pc_482257-124536.jpg",              imageAlt: "design development technology workspace"
            },
            {
              id: "6",              imageSrc: "http://img.b2bpic.net/free-photo/business-teamwork-success-concept_1421-16.jpg",              imageAlt: "success achievement professional growth"
            }
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="About Me"
          tagIcon={User}
          tagAnimation="slide-up"
          title="Passionate about creating meaningful digital experiences that resonate with audiences and drive real results."
          description="Your Name"
          subdescription="Creative Professional"
          icon={Lightbulb}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg"
          imageAlt="professional portrait headshot profile"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentySeven
          title="Services & Expertise"
          description="Explore the range of services I offer to help bring your vision to life"
          tag="What I Do"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",              title: "Strategic Design",              description: "Thoughtful visual design that aligns with your brand identity and resonates with your target audience through compelling aesthetics and user-centered approach.",              imageSrc: "http://img.b2bpic.net/free-photo/elegant-cozy-office-lifestyle_23-2149636247.jpg?_wi=2",              imageAlt: "Design strategy"
            },
            {
              id: "2",              title: "Development",              description: "Clean, scalable code that brings designs to life. Expertise in modern web technologies and frameworks to create performant, responsive digital products.",              imageSrc: "http://img.b2bpic.net/free-photo/professional-asian-businesswoman-working-her-office-via-laptop_7861-1636.jpg?_wi=2",              imageAlt: "Web development"
            },
            {
              id: "3",              title: "Brand Strategy",              description: "Comprehensive brand development that establishes clear identity, messaging, and positioning to differentiate you in the marketplace and connect with customers.",              imageSrc: "http://img.b2bpic.net/free-photo/people-studying-hard-table_23-2147656357.jpg?_wi=2",              imageAlt: "Brand strategy"
            },
            {
              id: "4",              title: "User Experience",              description: "Research-driven UX design that prioritizes user needs, creates intuitive interfaces, and delivers seamless experiences across all digital touchpoints.",              imageSrc: "http://img.b2bpic.net/free-photo/young-coworkers-sharing-concepts-together_329181-19755.jpg?_wi=2",              imageAlt: "User experience"
            }
          ]}
          gridVariant="uniform-4-items"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          carouselMode="buttons"
        />
      </div>

      <div id="work" data-section="work">
        <ProductCardTwo
          title="Featured Projects"
          description="A selection of my recent work that demonstrates design excellence and strategic implementation"
          tag="Portfolio"
          tagIcon={Award}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",              brand: "Tech Startup",              name: "Mobile App Redesign",              price: "2024",              rating: 5,
              reviewCount: "Client Success",              imageSrc: "http://img.b2bpic.net/free-photo/elegant-cozy-office-lifestyle_23-2149636247.jpg?_wi=3",              imageAlt: "Mobile app project"
            },
            {
              id: "2",              brand: "E-Commerce Brand",              name: "Website Overhaul",              price: "2024",              rating: 5,
              reviewCount: "Award Winner",              imageSrc: "http://img.b2bpic.net/free-photo/professional-asian-businesswoman-working-her-office-via-laptop_7861-1636.jpg?_wi=3",              imageAlt: "E-commerce website"
            },
            {
              id: "3",              brand: "Marketing Agency",              name: "Campaign Design",              price: "2023",              rating: 5,
              reviewCount: "Featured Work",              imageSrc: "http://img.b2bpic.net/free-photo/people-studying-hard-table_23-2147656357.jpg?_wi=3",              imageAlt: "Marketing campaign"
            }
          ]}
          gridVariant="uniform-4-items"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Clients Say"
          description="Feedback from people I've worked with and helped achieve their goals"
          tag="Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              role: "CEO",              company: "TechFlow Inc",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              name: "Michael Chen",              role: "Founder",              company: "Design Studios",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-mid-adult-businessman-using-computer-while-working-office-desk_637285-6746.jpg",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Emily Rodriguez",              role: "Marketing Director",              company: "Growth Brand Co",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-businesswoman-smiling_1262-21181.jpg",              imageAlt: "Emily Rodriguez"
            }
          ]}
          kpiItems={[
            { value: "50+", label: "Projects Completed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "8+", label: "Years Experience" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Let's Start Something Great"
          description="Have a project in mind? I'd love to hear about it. Get in touch with me today and let's discuss how I can help bring your vision to life."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Tell me about your project...",            rows: 5,
            required: true
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/happy-young-businesswoman-talking-mobile-phone-cafe_1262-20247.jpg"
          imageAlt="contact communication office meeting"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/financial-charts-kpi-metrics-displays-office_482257-126638.jpg"
          imageAlt="professional office workspace modern"
          logoText="Portfolio"
          copyrightText="© 2025 Your Name. All rights reserved."
          columns={[
            {
              title: "Navigation",              items: [
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Work", href: "#work" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Twitter", href: "https://twitter.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "GitHub", href: "https://github.com" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
