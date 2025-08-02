import React, { useRef } from 'react';
import image from "./assets/vite.svg";
import slideTheChangeImg from "./assets/Slide-the-change 2.png";
import Maps from "./assets/Maps.png";
import navfab from "./assets/navfab.png";
import navig from "./assets/navig.png";
import navtwitt from "./assets/navtwitt.png";
import navlink from "./assets/navlink.png";
import navema from "./assets/navema.png";
import Logoieee from "./assets/Logoieee.png";
import footfab from "./assets/footfab.png";
import footig from "./assets/footig.png";
import foottwitt from "./assets/foottwitt.png";
import footlink from "./assets/footlink.png";
import footema from "./assets/footema.png";
import backbutton from "./assets/backbutton.png";
import frontbutton from "./assets/frontbutton.png";

function App() {
  const upcomingScrollRef = useRef(null);
  const pastScrollRef = useRef(null);

  const scrollLeft = (ref) => {
    ref.current?.scrollBy({ left: -ref.current.offsetWidth, behavior: "smooth" });
  };

  const scrollRight = (ref) => {
    ref.current?.scrollBy({ left: ref.current.offsetWidth, behavior: "smooth" });
  };

  return (
    <>
      <nav>
        <div className='flex p-3 px-6 text-[15px] justify-between  h-fit w-full bg-blue-50'>
          <div className="flex gap-4 h-fit w-full text-blue-800">
            <div>IEEE.org</div>
            <div>IEEE <i>Xplore</i></div>
            <div>IEEE Standards</div>
            <div>IEEE Spectrum</div>
            <div>More IEEE Sites</div>
          </div>
          <div className="flex gap-4 h-fit w-[20%] ">
            <div><img src={navfab} alt="" /></div>
            <div><img src={navig} alt="" /></div>
            <div><img src={navtwitt} alt="" /></div>
            <div><img src={navlink} alt="" /></div>
            <div><img src={navema} alt="" /></div>
          </div>
        </div>
      </nav>

      <div className="relative w-[100vw] h-[75vh] overflow-hidden">
        <div className="absolute inset-0 bg-[url('./assets/home-bg.jpg')] bg-cover bg-center filter brightness-75 z-0"></div>

        <div className="relative z-10 flex flex-col justify-between h-full text-white">
          <div className="flex p-7 h-[50%] text-4xl">
            <img src={Logoieee} alt="" /></div>
          <div className="flex h-[50%] text-6xl p-10">IEEE VSSUT Student Branch</div>
        </div>
      </div>

      <div className="hero flex flex-wrap bg-black text-xl sticky top-0 z-40 text-white w-full font-bold gap-6 m-0">
        <div className="box hover:bg-blue-500 p-5 cursor-pointer">Home</div>
        <div className="box hover:bg-blue-500 p-5 cursor-pointer">Events</div>
        <div className="box hover:bg-blue-500 p-5 cursor-pointer">Achievements</div>
        <div className="box hover:bg-blue-500 p-5 cursor-pointer">Our Team</div>
        <div className="box hover:bg-blue-500 p-5 cursor-pointer">Activities</div>
        <div className="box hover:bg-blue-500 p-5 cursor-pointer">Contact Us</div>
      </div>

      <div className='flex flex-col m-5'>
        <div className='flex justify-center text-5xl m-10 font-200 text-blue-800'>About Us</div>
        <div className="flex justify-center align-middle text-gray-400 px-75 text-2xl text-center">
          IEEE is the world's largest technical professional organization dedicated to advancing
          technology for the benefit of humanity. As VSSUT’s branch, we host numerous events throughout
          the year, which are designed to help students reach their personal and professional development
          goals.
        </div>
      </div>

      <div className='flex justify-center text-6xl text-blue-800 m-15'>Achievements</div>
      <div className="flex overflow-x-scroll snap-x snap-mandatory space-x-9 m-7 px-4 py-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="min-w-[30%] h-[60vh] bg-blue-50 text-white rounded-xl flex items-center justify-center text-3xl font-bold snap-center hover:scale-105 hover:transition-transform duration-300">
            {i}
          </div>
        ))}
      </div>

      <div className='flex justify-center text-5xl m-10 font-200 text-blue-800'>Upcoming Events</div>
      <div className="flex justify-center align-middle text-gray-400 px-75 text-2xl text-center">
        <div>
          Stay tuned for exciting upcoming events that promise to inspire, engage, and bring the community together.
        </div>
      </div>

      {/* Slide the Change Section */}
      <div className="relative m-9">
        <button
          onClick={() => scrollLeft(upcomingScrollRef)}
          className="absolute left-[-25px] top-1/2 transform -translate-y-1/2 text-3xl font-bold bg-gray-300 p-3 rounded-full z-10 hover:bg-gray-400"
        >
          <img src={backbutton} alt="" />
        </button>

        <div
          className="flex overflow-x-scroll gap-4 snap-x snap-mandatory scroll-smooth"
          ref={upcomingScrollRef}
        >
          {[1, 2, 3].map((_, index) => (
            <div
              key={index}
              className="min-w-[100%] h-fit p-8 bg-blue-50 border-2-black text-black rounded-xl flex text-xl snap-center transition-transform duration-300"
            >
              <div className='w-[50%] h-[80%] m-auto flex flex-col justify-center items-center text-center'>
                <div className='text-4xl p-5'>Slide the Change</div>
                <div>
                  A virtual, non-live presentation challenge designed to empower individuals and
                  duos to creatively articulate ideas and advocate for positive change. Participants
                  are invited to submit concise, visually engaging presentations on critical themes
                  surrounding women's empowerment, innovation, leadership, and social transformation.
                </div>
                <button className='mt-5 text-xl border-black  rounded-3xl p-2 hover:scale-105 hover:bg-blue-400'>
                  REGISTER
                </button>
              </div>

              <div className="border-2-black m-auto w-[40%] h-[80%]">
                <img src={slideTheChangeImg} alt="Slide the Change" />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scrollRight(upcomingScrollRef)}
          className="absolute right-[-25px] top-1/2 transform -translate-y-1/2 p-3  rounded-full text-3xl font-bold z-10 hover:bg-gray-400"
        >
          <img src={frontbutton} alt="" />
        </button>
      </div>

      {/* Past Events Section */}
      <div className='flex justify-center text-5xl m-10 font-200 text-blue-800'>Past Events</div>
      <div className='relative m-9'>
        <button
          onClick={() => scrollLeft(pastScrollRef)}
          className="absolute left-[-25px] top-1/2 transform -translate-y-1/2  text-3xl font-bold p-3 rounded-full z-10 hover:bg-gray-400"
        >
          <img src={backbutton} alt="" />
        </button>

        <div
          className="flex overflow-x-scroll gap-4 snap-x snap-mandatory scroll-smooth"
          ref={pastScrollRef}
        >
          {[1, 2, 3, 4, 5, 6].map((_, index) => (
            <div
              key={index}
              className="gap-3 border-2-black text-black rounded-xl flex text-xl snap-center transition-transform duration-300"
            >
              <div className="border-2-black w-[30vw]">
                <img src={slideTheChangeImg} alt="Slide the Change" />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scrollRight(pastScrollRef)}
          className="absolute right-[-25px] top-1/2 transform -translate-y-1/2 p-3 rounded-full  text-3xl font-bold z-10 hover:bg-gray-400"
        >
          <img src={frontbutton} alt="" />

        </button>
      </div>
      {/*Activities*/}
      <div className="flex flex-col gap-7 justify-center  m-10 font-200 ">
        <div className='flex justify-center align-middle text-center text-blue-800 text-7xl m-8'>Activities</div>
        <div className="flex gap-7 m-4 p-3">
          <div className="flex flex-col text-2xl justify-center align-middle text-gray-500">
            <div>Explore insightful blogs written by our IEEE VSSUT student members on tech, innovation, and research. Explore insightful blogs written by our IEEE VSSUT student members on tech, innovation, and research.</div>
            <button className='text-gray-600 border-1 rounded-3xl w-fit p-2 m-5 border-blue-800 hover:bg-blue-800 hover:text-white'>BLOGS</button>
          </div>
          <div className="flex flex-col text-2xl justify-center align-middle text-gray-500">
            <div>Explore insightful magazines written by our IEEE VSSUT student members on tech, innovation, and research. Explore insightful magazines written by our IEEE VSSUT student members on tech, innovation, and research.</div>
            <button className='text-gray-600 border-1 rounded-3xl w-fit p-2 m-5 border-blue-800 hover:bg-blue-800 hover:text-white'>MAGAZINES</button>
          </div>
          <div className="flex flex-col text-2xl justify-center align-middle  text-gray-500">
            <div>Explore insightful papers written by our IEEE VSSUT student members on tech, innovation, and research. Explore insightful papers written by our IEEE VSSUT student members on tech, innovation, and research.</div>
            <button className='text-gray-600 border-1 rounded-3xl w-fit p-2 m-5 border-blue-800 hover:bg-blue-800 hover:text-white'>PAPERS</button>
          </div></div>
      </div>
      {/*contact us*/}

      <div className='bg-black flex  text-white p-10  items-center gap-8 justify-around'>
        <div className="flex flex-col w-[30%] m-3">
          <div className="m-3">
            <div className='text-4xl m-3'>Contact US</div>
            <div className='text-2xl m-2'>If you have any inquiries regarding our club, or would like to reach out to us about our events, please send us an email at:</div>
            <div className='text-3xl font-bold '>vssutieee@gmail.com</div></div>
          <div className='m-3'>
            <div className='text-4xl m-3'>Address</div>
            <div className='text-2xl m-3'> Institute of Electrical and Electronics EngineersVSSUT Branch</div>
            <div className='text-2xl m-3'>2025 IEEE VSSUT Student Branch</div>
          </div>
        </div>

        <div className='w-[30%] flex flex-col gap-1'>
          <div className="m-4">
            <div className='text-4xl m-3'>Quick Links</div>
            <div className='text-2xl m-2'>ieee.org</div>
            <div className='text-2xl m-2'>IEEE Spectrum</div>
            <div className='text-2xl m-2'>IEEE Xplore</div>
            <div className='text-2xl m-2'>IEEE Standards</div>
            <div className='text-2xl m-2'>More IEEE Websites</div></div>
          <div className='m-4'>
            <div className='text-4xl m-3'>Follow us</div>
            <div className="flex gap-4 h-fit ">
              <div className=''><img src={footfab} alt="" /></div>
              <div className=''><img src={footig} alt="" /></div>
              <div className=''><img src={foottwitt} alt="" /></div>
              <div className=''><img src={footlink} alt="" /></div>
              <div className=''><img src={footema} alt="" /></div>
            </div>
            <div className='flex gap-4'>
              {/* <img src={FacebookIcon} alt="Facebook" className='w-8 h-8' />
              <img src={TwitterIcon} alt="Twitter" className='w-8 h-8' />
              <img src={LinkedInIcon} alt="LinkedIn" className='w-8 h-8' /> */}
            </div>
          </div>
        </div>
        <div className='text-xl w-[30%]'>
          <img src={Maps} alt="" />
        </div>
      </div>
    </>
  );
}

export default App;
