import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

export const MainContentSection = (): JSX.Element => {
  // Food card data
  const topPicks = [
    {
      image: "/rectangle-41.png",
      category: "Hawai pizza",
      title: "Spicy Dips",
      price: "Rs. 600",
    },
    {
      image: "/rectangle-41-1.png",
      category: "Momo",
      title: "Everest Momo",
      price: "Rs. 200",
    },
    {
      image: "/rectangle-41-2.png",
      category: "Pasta With Double Cheeze",
      title: "Italianomandu",
      price: "Rs. 150",
    },
    {
      image: "/rectangle-41-3.png",
      category: "Spicy Chicken leg",
      title: "World Of Meat",
      price: "Rs. 700",
    },
  ];

  // Social media links
  const socialLinks = [
    { name: "Facebook", width: "w-[132px]" },
    { name: "Instagram", width: "w-[141px]" },
    { name: "Twitter", width: "w-[93px]" },
    { name: "LinkedIn", width: "w-[132px]" },
  ];

  // Footer company links
  const companyLinks = [
    "About",
    "All Products",
    "Location",
    "FAQ",
    "Contact Us",
  ];

  // Footer help links
  const helpLinks = [
    "Security",
    "Privacy",
    "Accessibility",
    "Terms & Conditions",
    "Size Guide",
  ];

  return (
    <section className="flex flex-col w-full items-center gap-10 py-10">
      {/* Top Picks Section */}
      <div className="flex flex-col w-full max-w-[1084px] items-start gap-[30px]">
        <h2 className="font-heading-xl-semibold text-foundation-blueb500 text-[length:var(--heading-xl-semibold-font-size)] tracking-[var(--heading-xl-semibold-letter-spacing)] leading-[var(--heading-xl-semibold-line-height)]">
          Top Pick
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {topPicks.map((item, index) => (
            <Card
              key={index}
              className="flex flex-col w-full shadow-drop-shadow-200 border-none"
            >
              <div className="w-full h-[152px] overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt={item.category}
                  src={item.image}
                />
              </div>
              <CardContent className="flex flex-col items-start gap-1 p-2">
                <div className="flex flex-col items-start w-full">
                  <p className="w-full font-['Source_Sans_Pro',Helvetica] font-normal text-gray-800 text-base leading-5">
                    {item.category}
                  </p>
                  <h3 className="w-full font-['Source_Sans_Pro',Helvetica] font-semibold text-gray-800 text-xl leading-6">
                    {item.title}
                  </h3>
                </div>
                <p className="w-full font-['Source_Sans_Pro',Helvetica] font-bold text-gray-900 text-2xl leading-[31.2px]">
                  {item.price}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Social Media Section */}
      <div className="flex flex-col items-center gap-10 w-full">
        <div className="flex flex-col items-center gap-10 max-w-[678px]">
          <p className="font-text-normal-16 text-foundation-blueb500 text-[length:var(--text-normal-16-font-size)] text-center tracking-[var(--text-normal-16-letter-spacing)] leading-[var(--text-normal-16-line-height)]">
            Follow Us
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-[60px]">
            {socialLinks.map((social, index) => (
              <Button
                key={index}
                variant="link"
                className={`${social.width} h-12 p-0`}
              >
                <span className="font-['Josefin_Sans',Helvetica] font-semibold text-foundation-blueb500 text-3xl text-center leading-[48px]">
                  {social.name}
                </span>
              </Button>
            ))}
          </div>
        </div>

        {/* Footer Section */}
        <footer className="w-full flex flex-col items-center gap-14 pt-0 pb-2 bg-foundationsecondarygreen-400">
          <Separator className="w-full h-px bg-white" />

          <div className="flex flex-col md:flex-row w-full max-w-[1084px] gap-8 md:gap-0 md:justify-between px-4 md:px-0">
            {/* Logo and Address */}
            <div className="flex flex-col w-full md:w-72 items-start gap-2.5">
              <div className="w-full h-10 relative">
                <img
                  className="w-[115px] h-[31px] mt-[3px]"
                  alt="Logo"
                  src="/logo.png"
                />
              </div>

              <address className="not-italic font-['Source_Sans_Pro',Helvetica] font-normal text-white text-base leading-6">
                685 Market Street
                <br />
                San Francisco, CA 94105,
                <br />
                United States
              </address>
            </div>

            <div className="flex flex-col md:flex-row items-start gap-8 md:gap-[30px] flex-1">
              {/* Company Links */}
              <div className="flex flex-col w-full md:w-[170px] items-start gap-2.5">
                <h3 className="font-['Josefin_Sans',Helvetica] font-semibold text-white text-xl leading-7">
                  Company
                </h3>

                <nav className="flex flex-col items-start gap-2.5 w-full">
                  {companyLinks.map((link, index) => (
                    <Button
                      key={index}
                      variant="link"
                      className="h-[25px] p-0 justify-start text-white hover:text-white/80 w-full"
                    >
                      <span className="font-text-normal-16 text-[length:var(--text-normal-16-font-size)] tracking-[var(--text-normal-16-letter-spacing)] leading-[var(--text-normal-16-line-height)]">
                        {link}
                      </span>
                    </Button>
                  ))}
                </nav>
              </div>

              {/* Help Links */}
              <div className="flex flex-col w-full md:w-[164px] items-start gap-2.5">
                <h3 className="font-['Josefin_Sans',Helvetica] font-semibold text-white text-xl leading-7">
                  Help
                </h3>

                <nav className="flex flex-col items-start gap-2.5 w-full">
                  {helpLinks.map((link, index) => (
                    <Button
                      key={index}
                      variant="link"
                      className="h-[25px] p-0 justify-start text-white hover:text-white/80 w-full"
                    >
                      <span className="font-text-normal-16 text-[length:var(--text-normal-16-font-size)] tracking-[var(--text-normal-16-letter-spacing)] leading-[var(--text-normal-16-line-height)]">
                        {link}
                      </span>
                    </Button>
                  ))}
                </nav>
              </div>

              {/* Newsletter */}
              <div className="flex flex-col w-full md:w-[296px] items-start gap-2.5">
                <h3 className="font-['Josefin_Sans',Helvetica] font-semibold text-white text-xl leading-7">
                  Newsletter
                </h3>

                <p className="text-white font-text-normal-16 text-[length:var(--text-normal-16-font-size)] tracking-[var(--text-normal-16-letter-spacing)] leading-[var(--text-normal-16-line-height)]">
                  Subscribe to our weekly Newsletter and receive updates via
                  email.
                </p>

                <div className="flex flex-col w-full items-start gap-1.5">
                  <div className="flex w-full items-center rounded-md bg-[#f6f7f9] overflow-hidden">
                    <Input
                      className="border-none bg-transparent text-white placeholder:text-white/70"
                      placeholder="Your email..."
                    />
                    <Button className="w-[130px] h-[45px] bg-white text-white hover:bg-white/90 rounded-md">
                      Subscribe
                    </Button>
                  </div>
                </div>

                <h3 className="font-['Josefin_Sans',Helvetica] font-semibold text-white text-xl leading-7 mt-2">
                  We Accept
                </h3>

                <img
                  className="w-full h-[33.5px]"
                  alt="Payment methods"
                  src="/image-3.png"
                />
              </div>
            </div>
          </div>

          <p className="font-text-normal-14 text-white text-[length:var(--text-normal-14-font-size)] tracking-[var(--text-normal-14-letter-spacing)] leading-[var(--text-normal-14-line-height)]">
            © 2022 - E-commerce by Kryptonyte
          </p>
        </footer>
      </div>
    </section>
  );
};
