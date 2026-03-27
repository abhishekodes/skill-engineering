import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-background py-16">
      <div className="container-neat">
        <div className="mb-16">
          <h2 className="heading-lg mb-6">Neat ideas deserve action</h2>
          <div className="flex items-center mb-6">
            <span className="text-3xl md:text-4xl font-bold">neat</span>
            <svg
              className="neat-icon h-6 w-6 mx-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12,0L10.6,1.4L9.2,0L7.8,1.4L6.4,0L5,1.4L3.6,0L2.2,1.4L0.8,0L0,0.8l1.4,1.4L0,3.6l1.4,1.4L0,6.4l1.4,1.4L0,9.2 l1.4,1.4L0,12l1.4,1.4L0,14.8l1.4,1.4L0,17.6L1.4,19L0,20.4L1.4,21.8L0,23.2L1.4,24.6L0,26l0.8,0.8l1.4-1.4l1.4,1.4l1.4-1.4l1.4,1.4 l1.4-1.4l1.4,1.4l1.4-1.4l1.4,1.4l1.4-1.4l1.4,1.4l1.4-1.4l1.4,1.4l1.4-1.4l1.4,1.4l1.4-1.4l1.4,1.4L24,26l-1.4-1.4l1.4-1.4l-1.4-1.4 l1.4-1.4l-1.4-1.4l1.4-1.4l-1.4-1.4l1.4-1.4l-1.4-1.4l1.4-1.4l-1.4-1.4l1.4-1.4l-1.4-1.4l1.4-1.4l-1.4-1.4l1.4-1.4L24,0.8l-0.8-0.8 l-1.4,1.4l-1.4-1.4l-1.4,1.4l-1.4-1.4l-1.4,1.4l-1.4-1.4l-1.4,1.4L12,0z" />
            </svg>
            <span className="text-3xl md:text-4xl font-bold">ideas</span>
          </div>
          <div className="text-3xl md:text-4xl font-bold mb-8">deserve action</div>
          <Link
            href="/contact-us"
            className="btn-neat-filled flex items-center w-fit"
          >
            <span>lets talk</span>
            <svg className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start border-t border-border pt-8">
          <div className="mb-8 md:mb-0">
            <Link href="/" className="mb-4 block">
              <svg
                className="h-8 w-8 md:h-10 md:w-10"
                viewBox="0 0 300 300"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M165.6,0l-15.6,15.6l-15.6-15.6L118.8,31.2L103.2,15.6L87.6,31.2L72,15.6L56.4,31.2L40.8,15.6L25.2,31.2L9.6,15.6L0,25.2 l15.6,15.6L0,56.4l15.6,15.6L0,87.6l15.6,15.6L0,118.8l15.6,15.6L0,150l15.6,15.6L0,181.2l15.6,15.6L0,212.4L15.6,228L0,243.6 L15.6,259.2L0,274.8L15.6,290.4L0,306l9.6,9.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6 l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l9.6-9.6l-15.6-15.6l15.6-15.6l-15.6-15.6 l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6 l-15.6-15.6l15.6-15.6L300,25.2l-9.6-9.6l-15.6,15.6l-15.6-15.6l-15.6,15.6l-15.6-15.6l-15.6,15.6l-15.6-15.6l-15.6,15.6L165.6,0z M72,72h156v156H72V72z" />
              </svg>
            </Link>
            <div className="text-sm">Neat &copy; 2025</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <Link
                href="/privacy-policy"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                Privacy Policy
              </Link>
            </div>
            <div>
              <Link
                href="/eu-projects"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                EU Projects
              </Link>
            </div>
            <div>
              <Link
                href="https://portal.vsbl.lt/"
                className="text-sm hover:opacity-70 transition-opacity"
                target="_blank"
                rel="noopener noreferrer"
              >
                Client portal
              </Link>
            </div>
          </div>

          <div className="flex space-x-6 mt-8 md:mt-0">
            <Link
              href="https://www.facebook.com/itsneatdigital/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:opacity-70 transition-opacity"
            >
              fb
            </Link>
            <Link
              href="https://www.instagram.com/itsneat.digital/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:opacity-70 transition-opacity"
            >
              ig
            </Link>
            <Link
              href="https://www.linkedin.com/company/itsneatdigital/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:opacity-70 transition-opacity"
            >
              in
            </Link>
            <Link
              href="https://www.behance.net/neat_digital"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:opacity-70 transition-opacity"
            >
              be
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
