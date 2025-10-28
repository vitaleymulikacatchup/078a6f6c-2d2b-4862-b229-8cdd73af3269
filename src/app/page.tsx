"use client"

import { Coffee, Menu, Award, Star, TrendingUp, Users, Mail } from "lucide-react";
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="BrewMaster Coffee"
          button={{
            text: "Order Now",
            href: "contact"
          }}
          className="bg-card/90 backdrop-blur-sm"
          navItemClassName="text-foreground/80 hover:text-primary-cta"
          buttonClassName="bg-primary-cta text-secondary-cta"
          buttonTextClassName="font-medium"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Premium Coffee Experience"
          description="Discover the perfect blend of quality and craftsmanship in every cup. From freshly roasted beans to expertly crafted beverages, we bring you the ultimate coffee experience."
          tag="Fresh Daily"
          tagIcon={Coffee}
          buttons={[
            { text: "Order Now", href: "contact" },
            { text: "View Menu", href: "products" }
          ]}
          imageSrc="https://images.pexels.com/photos/7162994/pexels-photo-7162994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Modern coffee shop interior with professional espresso equipment"
          imagePosition="right"
          className="py-16 lg:py-24"
          containerClassName="max-w-7xl mx-auto px-4"
          titleClassName="text-4xl lg:text-6xl font-bold text-foreground"
          descriptionClassName="text-lg text-foreground/70"
          tagClassName="bg-primary-cta/10 text-primary-cta border border-primary-cta/20"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Our Signature Coffees"
          description="Handcrafted beverages made with premium beans and expert techniques"
          tag="Menu"
          tagIcon={Menu}
          products={[
            {
              id: "1",
              brand: "BrewMaster",
              name: "Premium Espresso",
              price: "$4.50",
              rating: 5,
              reviewCount: "2.1k",
              imageSrc: "https://images.pexels.com/photos/33682396/pexels-photo-33682396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Premium espresso in elegant cup"
            },
            {
              id: "2",
              brand: "BrewMaster",
              name: "Artisan Latte",
              price: "$5.25",
              rating: 5,
              reviewCount: "1.8k",
              imageSrc: "https://images.pexels.com/photos/28098571/pexels-photo-28098571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Beautifully crafted latte with foam art"
            },
            {
              id: "3",
              brand: "BrewMaster",
              name: "Cold Brew Delight",
              price: "$4.75",
              rating: 4,
              reviewCount: "956",
              imageSrc: "https://images.pexels.com/photos/9305750/pexels-photo-9305750.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Refreshing cold brew coffee with ice"
            }
          ]}
          className="py-16"
          containerClassName="max-w-7xl mx-auto px-4"
          titleClassName="text-3xl font-bold text-center"
          descriptionClassName="text-foreground/70 text-center"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree
          title="What Makes Us Special"
          description="Experience the difference with our commitment to quality and service"
          tag="Quality"
          tagIcon={Award}
          features={[
            {
              id: "01",
              title: "Premium Beans",
              description: "Sourced from the finest coffee growing regions worldwide, our beans are carefully selected and freshly roasted daily for optimal flavor and aroma.",
              imageSrc: "https://images.pexels.com/photos/7125616/pexels-photo-7125616.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Premium coffee beans being roasted"
            },
            {
              id: "02",
              title: "Expert Brewing",
              description: "Our skilled baristas use professional-grade equipment and time-tested techniques to craft each cup with precision and care.",
              imageSrc: "https://images.pexels.com/photos/2067431/pexels-photo-2067431.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Professional coffee brewing equipment in action"
            },
            {
              id: "03",
              title: "Exceptional Service",
              description: "From the moment you walk in, our friendly team is dedicated to providing you with a welcoming atmosphere and personalized experience.",
              imageSrc: "https://images.pexels.com/photos/8936945/pexels-photo-8936945.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Friendly barista serving customer with a smile"
            }
          ]}
          className="py-16"
          containerClassName="max-w-7xl mx-auto px-4"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Real feedback from coffee lovers who choose BrewMaster"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Marketing Director",
              testimonial: "BrewMaster has become my daily ritual. The quality is consistently excellent, and the baristas truly know their craft. It's the perfect start to every morning.",
              imageSrc: "https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson, satisfied customer"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Software Engineer",
              testimonial: "I've tried coffee shops all over the city, but nothing compares to BrewMaster. The attention to detail in every cup and the warm atmosphere keep me coming back.",
              imageSrc: "https://images.pexels.com/photos/4559601/pexels-photo-4559601.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen enjoying his coffee"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Freelance Designer",
              testimonial: "As someone who spends hours in coffee shops, I can confidently say BrewMaster offers the best combination of quality coffee and productive environment.",
              imageSrc: "https://images.pexels.com/photos/5710147/pexels-photo-5710147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez working in coffee shop"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Business Owner",
              testimonial: "BrewMaster isn't just a coffee shop, it's a community. The staff knows my order, the coffee is always perfect, and the atmosphere makes every visit special.",
              imageSrc: "https://images.pexels.com/photos/6864505/pexels-photo-6864505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Kim, loyal customer"
            }
          ]}
          className="py-16"
          containerClassName="max-w-7xl mx-auto px-4"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Coffee Lovers Everywhere"
          description="Join thousands of satisfied customers who choose quality"
          tag="Partners"
          tagIcon={Users}
          logos={[
            "https://images.pexels.com/photos/16218527/pexels-photo-16218527.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/639132/pexels-photo-639132.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/27173014/pexels-photo-27173014.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/4820659/pexels-photo-4820659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/28272104/pexels-photo-28272104.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/4820659/pexels-photo-4820659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
          speed={40}
          showCard={true}
          className="py-12"
          containerClassName="max-w-7xl mx-auto px-4"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Our Impact"
          description="Numbers that showcase our commitment to excellence"
          tag="Statistics"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              value: "50K+",
              title: "Happy Customers",
              description: "Coffee lovers served with premium quality",
              icon: Users
            },
            {
              id: "2",
              value: "100+",
              title: "Coffee Varieties",
              description: "Unique blends and single origins available",
              icon: Coffee
            },
            {
              id: "3",
              value: "15+",
              title: "Years Experience",
              description: "Crafting the perfect coffee experience",
              icon: Award
            }
          ]}
          className="py-16"
          containerClassName="max-w-7xl mx-auto px-4"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about BrewMaster Coffee"
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "What makes your coffee special?",
              content: "We source premium beans from the world's finest coffee growing regions and roast them fresh daily. Our expert baristas use professional-grade equipment to ensure every cup meets our high standards."
            },
            {
              id: "2",
              title: "Do you offer dairy-free alternatives?",
              content: "Absolutely! We offer a variety of plant-based milk alternatives including oat milk, almond milk, soy milk, and coconut milk to accommodate all dietary preferences."
            },
            {
              id: "3",
              title: "Can I order online for pickup?",
              content: "Yes, we offer convenient online ordering through our website and mobile app. Simply place your order, choose your pickup time, and we'll have it ready when you arrive."
            },
            {
              id: "4",
              title: "Do you offer coffee subscriptions?",
              content: "We offer monthly coffee subscriptions with freshly roasted beans delivered to your door. Choose from our signature blends or explore single-origin options with flexible delivery schedules."
            }
          ]}
          className="py-16"
          containerClassName="max-w-7xl mx-auto px-4"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Newsletter"
          title="Stay Caffeinated with Updates"
          description="Subscribe to our newsletter for the latest coffee news, exclusive offers, and brewing tips delivered straight to your inbox."
          tagIcon={Mail}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive our newsletter and can unsubscribe at any time."
          imageSrc="https://images.pexels.com/photos/5198144/pexels-photo-5198144.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Cozy coffee shop interior with warm lighting"
          mediaPosition="right"
          className="py-16"
          containerClassName="max-w-7xl mx-auto px-4"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="BrewMaster Coffee"
          columns={[
            {
              items: [
                { label: "Menu", href: "products" },
                { label: "About Us", href: "about" },
                { label: "Our Story", href: "about" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              items: [
                { label: "Locations", href: "locations" },
                { label: "Franchise", href: "franchise" },
                { label: "Careers", href: "careers" },
                { label: "Wholesale", href: "wholesale" }
              ]
            }
          ]}
          className="mt-16"
          containerClassName="max-w-7xl mx-auto px-4"
          logoClassName="text-2xl font-bold text-foreground"
        />
      </div>
    </ThemeProvider>
  );
}