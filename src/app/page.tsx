"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Why Us",
          id: "#why-us",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "First Visit",
          id: "#first-visit",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Emergency",
          id: "#emergency",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="American Pediatric Dental Group"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Bright Smiles, Happy Kids: Premier Pediatric Dental Care"
      description="Welcome to American Pediatric Dental Group in Pembroke Pines, where we make dental visits fun, friendly, and fear-free for children and teens of all ages."
      buttons={[
        {
          text: "Book Appointment",
          href: "#contact",
        },
        {
          text: "Call Us Today",
          href: "tel:+19545551234",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-charming-african-american-girl-beach-female-model-with-curly-hair-jeans-clothes-sitting-sand-looking-camera-portrait-beauty-concept_74855-24542.jpg",
          alt: "Happy child",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-boy-taking-selfie-playground_23-2148308735.jpg",
          alt: "Joyful child",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-diverse-latin-people_23-2151057784.jpg",
          alt: "Smiling teen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-teen-boy-striped-t-shirt_176474-96369.jpg",
          alt: "Young boy",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-girl-against-glowing-stage-light_23-2147882962.jpg",
          alt: "Portrait of smiling girl against glowing stage light",
        },
      ]}
      avatarText="Over 5,000 Happy Smiles!"
      imageSrc="http://img.b2bpic.net/free-photo/smiling-happy-woman-looking-through-hand-frame_23-2148193885.jpg"
      imageAlt="Smiling child with bright teeth"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="why-us" data-section="why-us">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Why Parents Trust American Pediatric Dental Group"
      description={[
        "At American Pediatric Dental Group, we understand the unique needs of growing smiles. Our dedicated team provides compassionate care in a child-friendly environment, ensuring every visit is a positive experience. From experienced pediatric specialists to tailored treatment options, we’re committed to your child’s oral health and comfort.",
        "We offer a range of specialized services including care for children with special needs, various sedation options for anxiety-free visits, and convenient Saturday appointments to fit your busy schedule. We prioritize your child’s well-being, fostering a foundation for a lifetime of healthy dental habits.",
      ]}
      showBorder={false}
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardOne
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "pediatric-dentistry",
          name: "General Pediatric Dentistry",
          price: "Expert Care",
          imageSrc: "http://img.b2bpic.net/free-photo/little-boy-patient-dentist_1303-24391.jpg",
          imageAlt: "Dentist examining child's teeth",
        },
        {
          id: "orthodontics",
          name: "Orthodontics for Children",
          price: "Straight Smiles",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-girl-making-horn-gesture-against-white-background_23-2147839568.jpg",
          imageAlt: "Child with braces smiling",
        },
        {
          id: "dental-emergencies",
          name: "Dental Emergencies",
          price: "Immediate Help",
          imageSrc: "http://img.b2bpic.net/free-photo/female-dentist-examining-teeth-patient-clinic_23-2147906011.jpg",
          imageAlt: "Child holding jaw in pain",
        },
        {
          id: "sedation-dentistry",
          name: "Sedation Dentistry",
          price: "Anxiety-Free Visits",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-adorable-little-girl-walked-up-her-bed-sunny-morning_169016-24741.jpg",
          imageAlt: "Child calm in dental chair",
        },
        {
          id: "special-needs-dentistry",
          name: "Compassionate Care",
          price: "Tailored Support",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-looking-boy-sitting-dental-chair-clinic_23-2147905992.jpg",
          imageAlt: "Dentist interacting with special needs child",
        },
        {
          id: "preventive-care",
          name: "Preventive Care",
          price: "Long-Term Health",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-joyful-young-woman-with-curly-hair-holds-toothbrushes-smiles-broadly-has-white-teeth-after-regular-cleaning-wears-casual-striped-t-shirt-keeps-eyes-closed-isolated-pink-background_273609-61568.jpg",
          imageAlt: "Child brushing teeth happily",
        },
      ]}
      title="Our Comprehensive Pediatric Dental Services"
      description="From routine check-ups to specialized treatments, we offer a full spectrum of dental care designed for children and adolescents."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="\"Choosing American Pediatric Dental Group was the best decision for my kids. The staff is incredibly kind, the environment is welcoming, and my children actually look forward to their appointments! Highly recommend for anyone in Pembroke Pines.\""
      rating={5}
      author="Sarah M., Happy Parent"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-portrait-girl-with-blue-eyes-isolated-dark-grey-background_613910-10478.jpg",
          alt: "Sarah M.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-boy-with-copy-space_23-2148356561.jpg",
          alt: "Michael T.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-curly-hair_273609-12029.jpg",
          alt: "Emily R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-boy-studio-posing_23-2148356618.jpg",
          alt: "David C.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-little-girl-laughing_1122-686.jpg",
          alt: "Jessica L.",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="first-visit" data-section="first-visit">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Your Child's First Visit: A Gentle Welcome"
      description="We believe a positive first impression sets the stage for a lifetime of healthy dental habits. Here's what to expect on your child's initial visit."
      accordionItems={[
        {
          id: "step-1",
          title: "Before You Arrive",
          content: "We'll send you a New Patient Welcome Packet with forms and helpful tips to prepare your child for their visit. Our team is happy to answer any questions.",
        },
        {
          id: "step-2",
          title: "Warm Welcome & Check-in",
          content: "Upon arrival, you'll be greeted by our friendly staff in our vibrant, child-centric waiting area. We aim for minimal wait times to keep little ones happy.",
        },
        {
          id: "step-3",
          title: "Meeting Your Pediatric Dentist",
          content: "Your child will meet their dentist in a relaxed setting, allowing them to feel comfortable and build trust before any examination begins.",
        },
        {
          id: "step-4",
          title: "Gentle Exam & Cleaning",
          content: "Our dentists perform a thorough yet gentle examination, explaining everything in an age-appropriate way. A compassionate cleaning and fluoride treatment follows.",
        },
        {
          id: "step-5",
          title: "Personalized Oral Health Plan",
          content: "We'll discuss our findings, any concerns, and develop a customized oral health plan tailored to your child's specific needs and developmental stage.",
        },
        {
          id: "step-6",
          title: "Scheduling Future Smiles",
          content: "Before you leave, we'll help you schedule your child's next preventative appointment, ensuring their healthy smile continues to flourish.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/kid-holding-school-supplies-her-backpack_23-2148668638.jpg"
      imageAlt="Child happily interacting with a dental assistant during a first visit"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "At what age should my child first see a dentist?",
          content: "The American Academy of Pediatric Dentistry recommends a child's first dental visit by their first birthday, or within six months after their first tooth erupts.",
        },
        {
          id: "q2",
          title: "What makes a pediatric dentist different?",
          content: "Pediatric dentists have an additional two to three years of specialized training beyond dental school, focusing on the unique oral health needs of children from infancy through adolescence, including those with special healthcare needs.",
        },
        {
          id: "q3",
          title: "Do you accept dental insurance?",
          content: "Yes, we accept most major dental insurance plans. Please contact our office with your insurance details, and our team will be happy to assist you in understanding your benefits.",
        },
        {
          id: "q4",
          title: "What if my child is anxious about dental visits?",
          content: "We specialize in making dental visits stress-free! Our team uses gentle techniques, positive reinforcement, and offers various sedation options to ensure a comfortable and anxiety-free experience for every child.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-patients-ophthalmologist-s-office_23-2150801426.jpg"
      imageAlt="Dentist explaining to a parent and child in a modern dental office"
      mediaAnimation="opacity"
      mediaPosition="left"
      title="Frequently Asked Questions"
      description="Find answers to common questions about pediatric dental care, appointments, and what makes our clinic special."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="emergency" data-section="emergency">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Dental Emergency? We're Here to Help!"
      tag="Urgent Care"
      metrics={[
        {
          id: "metric-1",
          value: "Immediate",
          description: "Call for Urgent Care",
        },
        {
          id: "metric-2",
          value: "Expert",
          description: "Compassionate Response",
        },
        {
          id: "metric-3",
          value: "Peace of Mind",
          description: "Your Child's Comfort First",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="final-cta" data-section="final-cta">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Ready to Schedule Your Child's Visit?"
      description="Give your child the gift of a healthy, happy smile. Our compassionate team is eager to welcome your family."
      buttons={[
        {
          text: "Book Online Now",
          href: "#contact",
        },
        {
          text: "Call Our Office",
          href: "tel:+19545551234",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "downward-rays-static",
      }}
      tag="Connect with Us"
      title="Visit Our Pembroke Pines Clinic"
      description="American Pediatric Dental Group - Pembroke Pines\n123 Pediatric Plaza, Suite 100\nPembroke Pines, FL 33024\n\nPhone: (954) 555-1234\nEmail: info@ameripediatricdental.com\n\nOffice Hours:\nMon-Fri: 8:00 AM - 5:00 PM\nSat: 9:00 AM - 2:00 PM (by appointment)\nSun: Closed"
      imageSrc="http://img.b2bpic.net/free-photo/children-teacher-opening-door-from-classroom_259150-60382.jpg"
      imageAlt="Exterior view of American Pediatric Dental Group clinic in Pembroke Pines"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Your Email for Updates"
      buttonText="Subscribe"
      termsText="Join our newsletter for health tips and special offers."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="American Pediatric Dental Group"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Pediatric Dentistry",
              href: "#services",
            },
            {
              label: "Orthodontics",
              href: "#services",
            },
            {
              label: "Dental Emergencies",
              href: "#services",
            },
            {
              label: "Sedation Options",
              href: "#services",
            },
            {
              label: "Special Needs Care",
              href: "#services",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Why Choose Us",
              href: "#why-us",
            },
            {
              label: "First Visit Experience",
              href: "#first-visit",
            },
            {
              label: "Patient Reviews",
              href: "#reviews",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Our Location",
              href: "#contact",
            },
            {
              label: "Call Us: (954) 555-1234",
              href: "tel:+19545551234",
            },
            {
              label: "Email: info@ameripediatricdental.com",
              href: "mailto:info@ameripediatricdental.com",
            },
            {
              label: "Book Appointment",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 American Pediatric Dental Group. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
