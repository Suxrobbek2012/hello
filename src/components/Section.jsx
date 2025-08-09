import React from 'react';
import gol from '../assets/image 5.png';

const Section = () => {
  return (
    <div>
      <div className='flex border-bottom-black border-black items-center justify-center gap-44'>
        <img src={gol} alt="Logo" />
        <h1 className='text text-error text-3xl hover:text-black hover:text-4xl'>
          +998 (90)-606-66-66
        </h1>
        <button className='btn btn-primary hover:w-82 hover:h-32 hover:text-5xl'>
          оставить заявку
        </button>
      </div>

      <hr />

      <header>
        <div>
          <nav className='flex'>
            <ul className='gap-44 flex justify-center text-center items-center'>
              <li className='text text-error text-3xl hover:text-black hover:text-5xl'>о бренде</li>
              <li className='text text-error text-3xl hover:text-black hover:text-5xl'>продукциИ</li>
              <li className='text text-error text-3xl hover:text-black hover:text-5xl'>преимущества</li>
              <li className='text text-error text-3xl hover:text-black hover:text-5xl'>открыть клуб</li>
              <li className='text text-error text-3xl hover:text-black hover:text-5xl'>контакты</li>
            </ul>
          </nav>
        </div>
      </header>

      <section className='flex w-full h-[225px] bg-blue flex-col items-center justify-center gap-44'>
      </section>
    </div>
  );
};

export default Section;
