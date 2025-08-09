
  import React, { useState, useEffect } from 'react';
  import { ChevronLeft, ChevronRight, Phone, Mail, MapPin, Play, Users, Wrench, Clock, Target, Headphones, Monitor, Package, Truck, Settings } from 'lucide-react';
  import img from "../assets/bg.png";
  import gol from "../assets/image 5.png";

  const TrueFitnessHomepage = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    return (
      <div>
  <div className='flex border-bottom-black border-black items-center justify-center gap-44'>
  <img src={gol}/>
  <h1 className='text text-error text-3xl hover:text-black hover:text-4xl'>+998 (90)-606-66-66</h1>
  <button className='btn btn-primary hover:w-82 hover:h-32 hover:text-5xl'>оставить заявку</button>
  </div>
  <hr className=''/>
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


      <div className="relative w-full h-screen overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source
            src="https://www.w3schools.com/howto/rain.mp4" 
            type="video/mp4"
          />
          hello
        </video>

        <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-4">True Fitness</h1>
          <p className="text-lg max-w-xl">
            clasic
          </p>
          <button className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-full">
            go
          </button>
        </div>
      </div>

        <section className="py-12 bg-gradient-to-r from-cyan-400 to-cyan-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold">
              TRUE - ВЕДУЩИЙ МИРОВОЙ<br/>
              ПРОИЗВОДИТЕЛЬ ПРЕМИАЛЬНОГО ФИТНЕС<br/>
              ОБОРУДОВАНИЯ
            </h2>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-5xl font-bold text-gray-900 mb-2">
                  TRUE
                </h3>
                <h3 className="text-5xl font-bold text-cyan-400 mb-8">
                  FITNESS
                </h3>
                
                <p className="text-lg font-semibold text-gray-800 mb-8 leading-relaxed">
                  СОВРЕМЕННОЕ И<br/>
                  НАДЕЖНОЕ<br/>
                  ОБОРУДОВАНИЕ ДЛЯ<br/>
                  ФИТНЕС-КЛУБОВ
                </p>
                
                <div className="flex items-center text-cyan-400 font-semibold">
                  <span className="text-lg">КАРДИО<br/>ТРЕНАЖЕРЫ</span>
                  <div className="ml-4">
                    <ChevronRight className="w-8 h-8" />
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-cyan-400 to-blue-500 transform rotate-12 opacity-20"></div>
                <div className="relative z-10">
  <img className='w-full h-full' src={img} alt="00_rec" />
                  
                  <div className="flex justify-center mt-6 space-x-3">
                    <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative h-80 rounded-lg overflow-hidden">
  <img className='w-full h-full' src={img} alt="00_rec" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <p className="text-white text-sm mb-2">ЛУЧШИЕ<br/>ХАРАКТЕРИСТИКИ</p>
                  <div className="bg-cyan-400 text-white px-4 py-2 rounded text-sm font-semibold inline-block">
                    ВЫСОКОЕ КАЧЕСТВО И<br/>НАДЕЖНОСТЬ
                  </div>
                </div>
              </div>

              <div className="bg-cyan-400 text-white p-8 rounded-lg h-80 flex flex-col justify-center">
                <h4 className="text-2xl font-bold mb-6">НИЗКАЯ СТОИМОСТЬ<br/>ВЛАДЕНИЯ</h4>
                <p className="text-sm leading-relaxed">
                  Минимальные расходы Оборудования на<br/>
                  обслуживание и ремонт благодаря<br/>
                  высочайшему качеству изготовления и<br/>
                  надежности конструкции оборудования<br/>
                  TRUE. Превосходное соотношение<br/>
                  вложения с прибылью
                </p>
              </div>

              <div className="bg-gray-700 text-white p-8 rounded-lg h-80 flex flex-col justify-center">
                <h4 className="text-2xl font-bold mb-6">КАЧЕСТВЕННЫЙ И<br/>ОПЕРАТИВНЫЙ СЕРВИС</h4>
                <p className="text-sm leading-relaxed">
                  Быстрое реагирование на заявки<br/>
                  клиентов и качественное решение<br/>
                  любых вопросов. Мы гарантируем<br/>
                  поддержку наших партнеров на<br/>
                  протяжении всего срока эксплуатации<br/>
                  оборудования.
                </p>
              </div>

              <div className="relative h-80 rounded-lg overflow-hidden">
  <img className='w-full h-full' src={img} alt="00_rec" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <p className="text-white text-sm mb-2">ЛУЧШИЕ<br/>ХАРАКТЕРИСТИКИ</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl font-bold text-cyan-400 mb-12">
                  МЫ ПРЕДЛАГАЕМ<br/>
                  ПОЛНЫЙ КОМПЛЕКС УСЛУГ
                </h2>
                
                <div className="grid grid-cols-2 gap-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                      <Headphones className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-3">КОНСАЛТИНГ</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Помощь в подборе<br/>
                      оборудования с учетом<br/>
                      особенностей объекта и<br/>
                      пожеланий заказчика и<br/>
                      запросы функциональность
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                      <Play className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-3">ВИДЕО ИНСТРУКЦИИ<br/>ЭКСПЛУАТАЦИИ</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Обучение персонала<br/>
                      правильной эксплуатации<br/>
                      оборудования
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                      <Target className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-3">ПОДБОР ОБОРУДОВАНИЯ<br/>ПО МЕТРАЖУ</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Планировка зала с учетом<br/>
                      эргономики и<br/>
                      эффективности<br/>
                      использования оборудования<br/>
                      и площади
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                      <Monitor className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-3">ВИРТУАЛЬНЫЙ SHOW ROOM</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Виртуальные туры по нашему<br/>
                      шоу-руму для удобства<br/>
                      выбора оборудования
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                      <Settings className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-3">ПОСТАВКА ЗАПЧАСТЕЙ</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Поставка всех необходимых<br/>
                      запчастей и<br/>
                      комплектующих элементов
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                      <Truck className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-3">ДОСТАВКА ПО ВСЕМУ<br/>УЗБЕКИСТАНУ</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Быстрая логистика<br/>
                      доставки оборудования<br/>
                      прямиком до вашего<br/>
                      объекта
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
  <img className='w-full h-full' src={img} alt="00_rec" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16">
              <div className="relative">
  <img className='w-full h-full' src={img} alt="00_rec" />
              </div>
              
              <div className="flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-8 leading-tight">
                  ПОЛУЧИТЬ ЭКСКЛЮЗИВНОЕ<br/>
                  ПРЕДЛОЖЕНИЕ НА ТРЕНАЖЕРЫ<br/>
                  TRUE FITNESS
                </h2>
                
                <p className="text-gray-600 text-sm mb-8">
                  Мы свяжем свяжитесь с вами в течение на ваш входящий<br/>
                  звонок в течение 15 минут в рабочее время
                </p>
                
                <div className="space-y-4 mb-6">
                  <input
                    type="text"
                    placeholder="ИМЯ"
                    className="w-full p-4 border-2 border-gray-200 rounded focus:outline-none focus:border-cyan-400 bg-gray-50"
                  />
                  <div className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <img src="https://flagcdn.com/w20/uz.png" alt="UZ" className="w-6 h-4" />
                      <span className="text-sm">+998</span>
                    </div>
                    <input
                      type="tel"
                      placeholder="(__) ___ __ __"
                      className="flex-1 p-4 border-2 border-gray-200 rounded focus:outline-none focus:border-cyan-400 bg-gray-50"
                    />
                  </div>
                  <button
                    onClick={() => alert('Форма отправлена!')}
                    className="w-full bg-cyan-400 text-white py-4 rounded font-semibold hover:bg-cyan-500 transition-colors text-lg"
                  >
                    ОТПРАВИТЬ
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 leading-relaxed">
                  Нажимая на кнопку, вы даете согласие на обработку<br/>
                  персональных данных и согoвылашаетесь c политикой<br/>
                  конфиденциальности
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-cyan-400 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold mb-6 text-lg">КАТАЛОГ ТОВАРОВ</h3>
                <ul className="space-y-3 text-sm">
                  <li><a href="#" className="hover:underline">КАРДИО ТРЕНАЖЕРЫ</a></li>
                  <li><a href="#" className="hover:underline">СИЛОВЫЕ ТРЕНАЖЕРЫ</a></li>
                  <li><a href="#" className="hover:underline">ТРЕНИРОВОЧНАЯ ЗОНА</a></li>
                  <li><a href="#" className="hover:underline">TRUE STRETCH</a></li>
                  <li><a href="#" className="hover:underline">ФУНКЦИОНАЛЬНЫЙ ТРЕНИНГ</a></li>
                  <li><a href="#" className="hover:underline">СВОБОДНЫЕ ВЕСА</a></li>
                  <li><a href="#" className="hover:underline">АКСЕССУАРЫ</a></li>
                  <li className="pt-4"><a href="#" className="hover:underline font-semibold">© TRUE FITNESS</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold mb-6 text-lg">ИНФОРМвАЦИЯ</h3>
                <ul className="space-y-3 text-sm">
                  <li><a href="#" className="hover:underline">О БРЕНДЕ</a></li>
                  <li><a href="#" className="hover:underline">ОТВЕТСаТВЕННОСТЬ</a></li>
                  <li><a href="#" className="hover:underline">ОПЛАТА И ДОСТАВКА</a></li>
                  <li><a href="#" className="hover:underline">ГАРАНТИЯ</a></li>
                  <li><a href="#" className="hover:underline">НОВОСТИ</a></li>
                  <li><a href="#" className="hover:underline">КОНТАКТЫ</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold mb-6 text-lg">КОНТАКТЫ</h3>
                <div className="space-y-3 text-sm">
                  <p>Узбекистан Республикаси</p>
                  <p>100095 г.Ташкент</p>
                  <p>ул.Беруния, 32А</p>
                  <div className="pt-4">
                    <p className="font-semibold">71 200 02 22</p>
                    <p>info@truefitness.uz</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-bold mb-6 text-lg">ПОДПИСАТЬСфЯ НА НОВОСТИ<br/>И АКЦИИ</h3>
                <div className="flex mb-6">
                  <input
                    type="email"
                    placeholder="E-mail"
                    className="flex-1 p-3 rounded-l text-gray-800 text-sm"
                  />
                  <button className="bg-cyan-500 px-6 rounded-r hover:bg-cyan-600 font-bold">
                    →
                  </button>
                </div>
                
                <p className="text-xs leading-relaxed mb-6">
                  Нажимая на кнопку, вы даете согласие на обработку<br/>
                  персональных данных и соглашаетесь c политикой<br/>
                  конфиденциальности
                </p>
                
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    </div>
                  <span className="font-bold text-lg">TRUE FITNESS</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

    );
  };

  export default TrueFitnessHomepage;
