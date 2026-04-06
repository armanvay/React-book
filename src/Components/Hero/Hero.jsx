import React from 'react';
import Heroimg from '../../assets/pngwing 1.png'

const Hero = () => {
    return (
      <div className="hero bg-base-200 max-sm:h-125 container mx-auto rounded-2xl my-10">
        <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
          <img
            src={Heroimg}
            className="max-w-sm rounded-lg bg-base-200 "
          />
          <div className="">
            <h1 className="text-5xl font-bold">
              Books to freshen up <br /> your bookshelf
            </h1>

            <button className="btn mt-10 btn-success font-bold text-white">
              View The List
            </button>
          </div>
        </div>
      </div>
    );
};

export default Hero;