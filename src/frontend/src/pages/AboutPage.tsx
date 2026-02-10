import { SALON_NAME } from '@/lib/branding';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">About {SALON_NAME}</h1>

        <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
          <p className="text-lg leading-relaxed">
            Welcome to {SALON_NAME}, where premium grooming meets personalized service. Since our
            founding, we've been dedicated to providing an exceptional experience that goes beyond
            just a haircut.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Our Philosophy</h2>
          <p className="leading-relaxed">
            We believe that grooming is an art form. Every client deserves dedicated attention,
            which is why we offer exclusive one-hour sessions. This ensures that our expert
            stylists can focus entirely on you, understanding your needs and delivering results that
            exceed expectations.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Expert Team</h2>
          <p className="leading-relaxed">
            Our team consists of highly trained professionals with years of experience in the latest
            cutting techniques and styling trends. We continuously invest in education and training
            to ensure we're always at the forefront of the industry.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Premium Experience</h2>
          <p className="leading-relaxed">
            From the moment you walk through our doors, you'll experience the difference. Our modern
            facility, premium products, and attention to detail create an atmosphere of luxury and
            relaxation. We're not just a salon—we're a destination for those who appreciate quality.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Our Commitment</h2>
          <p className="leading-relaxed">
            We're committed to making every visit memorable. Whether you're preparing for a special
            occasion or maintaining your signature look, we treat every appointment with the same
            level of care and professionalism. Your satisfaction is our success.
          </p>
        </div>
      </div>
    </div>
  );
}
