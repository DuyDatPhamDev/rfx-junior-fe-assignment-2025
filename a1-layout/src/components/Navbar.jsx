import { Icon } from "@iconify/react";
export default function Navbar() {
  return (
    <header className="bg-white shadow-sm pb-8">
      <div className="flex justify-between items-center">
        <div className="text-gray-700 font-medium flex items-center gap-2 divider-info ml-8 pl-4">
          <Icon icon="tdesign:location" />
          <span>45 New Eskaton Road, Austria</span>
          <Icon icon="mdi:clock-outline" />
          <span>Sun to Friday: 8.00 am - 7.00 pm, Austria</span>
        </div>
        <div className="flex items-center gap-2 pr-8 divider-after">
          <button className="flex items-center font-medium rounded-full text-gray-700">
            <span>Language</span>
            <Icon icon="dashicons:arrow-down" />
          </button>
          <a href="#">Faq</a>
          <a href="#">Support</a>
          <a href="#" className="flex items-center gap-1 mr-2">
            <span>Sign in/ Register</span>
            <Icon icon="ri:arrow-down-s-line" />
          </a>
        </div>
      </div>
      <hr />
      <div className="flex items-center">
        <div className="relative">
          <img src="logobg.png" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center gap-x-2 justify-center mr-10 pr-10">
            <img src="logo.png" className="h-12" />
            <span className="font-extrabold text-3xl text-white ml-2">
              Tours
            </span>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <a href="#" className="flex items-center gap-1">
            <span>Home</span>
            <Icon icon="ri:arrow-down-s-line" />
          </a>
          <a href="#">About Us</a>
          <a href="#" className="flex items-center gap-1">
            <span>Destination</span>
            <Icon icon="ri:arrow-down-s-line" />
          </a>
          <a href="#">Services</a>
          <a href="#" className="flex items-center gap-1">
            <span>Trip</span>
            <Icon icon="ri:arrow-down-s-line" />
          </a>
          <a href="#" className="flex items-center gap-1">
            <span>Pages</span>
            <Icon icon="ri:arrow-down-s-line" />
          </a>
          <a href="#" className="flex items-center gap-1">
            <span>Blog</span>
            <Icon icon="ri:arrow-down-s-line" />
          </a>
          <a href="#">Contact Us</a>
        </nav>

        <button className="items-center gap-2 flex bg-darkblue px-6 py-2 rounded-full hover:bg-secondary transition ml-auto mr-10">
          <span>Request A Quote</span>
          <Icon icon="guidance:left-arrow"></Icon>
        </button>
      </div>
    </header>
  );
}
