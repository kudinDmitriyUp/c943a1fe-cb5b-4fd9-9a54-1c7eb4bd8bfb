"use client"
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import SplitAboutMetric from '@/components/sections/about/SplitAboutMetric';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function SalonPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="grid"
      cardStyle="gradient-bordered"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Jawed Habib"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="JAWED HABIB"
          description="Premium hair styling and transformation at Barrackpore's finest salon. Experience elegance and expertise."
          buttons={[
            {
              text: "Book Appointment",
              href: "contact"
            },
            {
              text: "Explore Services",
              href: "services"
            }
          ]}
          slides={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741062735-l4rm6bvi.jpg",
              imageAlt: "Modern luxury salon interior"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741063436-zzx42cj8.jpg",
              imageAlt: "Professional styling service"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741064506-hpa5qnhl.jpg",
              imageAlt: "Premium salon ambiance"
            }
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAboutMetric
          title="Where Elegance Meets Expertise"
          description={[
            "Jawed Habib Salon brings years of professional expertise to Barrackpore, specializing in cutting-edge hair transformations and premium styling services. Our salon combines contemporary design with traditional excellence, offering clients an unparalleled experience in a sleek, modern environment.",
            "Every service is personalized to your unique style and needs, delivered by our team of certified stylists committed to your complete satisfaction."
          ]}
          metrics={[
            {
              label: "Years of Experience",
              value: "15+"
            },
            {
              label: "Satisfied Clients",
              value: "5000+"
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardSix
          title="Our Services"
          description="Discover our comprehensive range of professional hair styling and treatment services"
          textboxLayout="default"
          features={[
            {
              id: 1,
              title: "Premium Haircuts",
              description: "Professional cuts tailored to your face shape and personal style. From classic fades to modern textured cuts.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741065192-9xx85tnp.jpg",
              imageAlt: "Professional haircut service"
            },
            {
              id: 2,
              title: "Hair Coloring & Highlights",
              description: "Expert color services using premium international brands. Achieve your dream hair color with precision and care.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741065948-o7lg3mig.jpg",
              imageAlt: "Hair coloring treatment service"
            },
            {
              id: 3,
              title: "Hair Treatments & Spa",
              description: "Nourishing treatments including keratin therapy, protein treatments, and rejuvenating hair spa services.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741066844-tuvzooan.jpg",
              imageAlt: "Hair spa treatment service"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Expert Stylists"
          description="Talented professionals dedicated to creating your perfect look"
          textboxLayout="default"
          animationType="slide-up"
          members={[
            {
              id: "1",
              name: "Priya Sharma",
              role: "Senior Stylist & Colorist",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741067587-w7us68r3.jpg",
              imageAlt: "Portrait of Priya Sharma"
            },
            {
              id: "2",
              name: "Ananya Gupta",
              role: "Master Haircutter",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741068216-3wxwg87o.jpg",
              imageAlt: "Portrait of Ananya Gupta"
            },
            {
              id: "3",
              name: "Neha Verma",
              role: "Treatment Specialist",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741068867-4cv3lub5.jpg",
              imageAlt: "Portrait of Neha Verma"
            },
            {
              id: "4",
              name: "Divya Patel",
              role: "Senior Stylist",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741069577-4o0y5wh7.jpg",
              imageAlt: "Portrait of Divya Patel"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Our Clients Say"
          description="Real feedback from satisfied customers"
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Anjali",
              handle: "@anjali_style",
              testimonial: "Jawed Habib transformed my hair completely. The team is professional, friendly, and truly understands what you want. Highly recommended!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741070629-6a9cqjmn.jpg",
              imageAlt: "Portrait of Anjali"
            },
            {
              id: "2",
              name: "Meera",
              handle: "@meera_beauty",
              testimonial: "Best salon experience in Barrackpore. The stylists are experts and the ambiance is absolutely stunning. I'm a regular now!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741071177-lpmzsreq.jpg",
              imageAlt: "Portrait of Meera"
            },
            {
              id: "3",
              name: "Priya",
              handle: "@priya_looks",
              testimonial: "Amazing service and incredible results. They listened to my requirements and delivered exactly what I wanted. Worth every rupee!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741071743-qrbyqenu.jpg",
              imageAlt: "Portrait of Priya"
            },
            {
              id: "4",
              name: "Sapna",
              handle: "@sapna_chic",
              testimonial: "The hair coloring service is exceptional. They used premium products and the color came out perfect. Feeling so confident now!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741072443-gommfcsl.jpg",
              imageAlt: "Portrait of Sapna"
            },
            {
              id: "5",
              name: "Riya",
              handle: "@riya_hair",
              testimonial: "Professional staff, hygienic environment, and results that exceed expectations. Jawed Habib is my go-to salon!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741073377-axegr7vk.jpg",
              imageAlt: "Portrait of Riya"
            },
            {
              id: "6",
              name: "Komal",
              handle: "@komal_glam",
              testimonial: "Had the best haircut and styling session. The stylists really know their craft. Highly skilled and genuinely caring team.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32pj8e1GcgiOEWWC6aYveoEdoWX/uploaded-1763741074319-mwvobzyu.jpg",
              imageAlt: "Portrait of Komal"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Get answers to common questions about our services and salon"
          textboxLayout="default"
          faqs={[
            {
              id: "1",
              title: "What are your salon hours?",
              content: "We are open Monday to Sunday, 10:00 AM to 8:00 PM. Sunday hours are 10:00 AM to 7:00 PM. Feel free to visit us at your convenience!"
            },
            {
              id: "2",
              title: "Do I need to book an appointment in advance?",
              content: "While walk-ins are welcome, we recommend booking an appointment to avoid waiting. You can book through our contact form or call us directly."
            },
            {
              id: "3",
              title: "What hair coloring brands do you use?",
              content: "We use premium international and Indian brands including L'Oréal, Schwarzkopf, and other certified products ensuring safety and quality for your hair."
            },
            {
              id: "4",
              title: "Are your services suitable for all hair types?",
              content: "Absolutely! Our stylists are trained to work with all hair types and textures. We customize every service to your specific hair needs and goals."
            },
            {
              id: "5",
              title: "Do you offer at-home hair treatment products?",
              content: "Yes, we recommend and sell professional-grade hair care products tailored to your hair type to maintain your salon look at home."
            },
            {
              id: "6",
              title: "What is your cancellation policy?",
              content: "We request a 24-hour notice for cancellations. Cancellations within 24 hours may incur a small cancellation fee."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Book Your Appointment"
          description="Reserve your spot at Jawed Habib Salon. Fill in your details and we'll confirm your booking."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "service",
              type: "text",
              placeholder: "Service Required (e.g., Haircut, Coloring)",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Any special requests or preferences?",
            rows: 4,
            required: false
          }}
          buttonText="Book Appointment"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Jawed Habib"
          columns={[
            {
              items: [
                {
                  label: "Home",
                  href: "#"
                },
                {
                  label: "Services",
                  href: "services"
                },
                {
                  label: "Team",
                  href: "team"
                }
              ]
            },
            {
              items: [
                {
                  label: "Testimonials",
                  href: "testimonials"
                },
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Book Now",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Location",
                  href: "#"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Hours",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}