import React, { useEffect, useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]); 
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (meals.length ? (prev + 1) % meals.length : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, [meals]);

  const handleKey = (e) => {
    if (e.keyCode === 13) {
      fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then(res => res.json())
        .then(data => setMeals(data.meals || []))
        .catch(err => console.log(err));
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-32 py-12 gap-12 relative">
        <div className="md:w-1/2 max-w-xl text-left">
          <h1 className="text-gray-700 mb-4 text-lg sm:text-xl md:text-2xl">
            If You Want to
            <span className="inline-block p-2 bg-black rounded-2xl text-white">
              Save
            </span>
            Your Data
          </h1>
          <p className="text-gray-700 mb-6 text-base sm:text-lg">Join to our academy</p>
          <button className="bg-black hover:bg-green-500 text-white font-bold py-2 px-4 rounded-full transition-all duration-300 text-sm sm:text-base">
            Apply Now To Find Your Seat
          </button>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="mockup-phone border-4 border-gray-800 rounded-3xl shadow-2xl w-56 sm:w-64 h-96 sm:h-[480px] relative bg-black transform rotate-6 hover:rotate-0 transition-transform duration-700 ease-in-out">
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-400 rounded-full"></div>
            <div className="mockup-phone-display w-full h-full overflow-hidden rounded-2xl">
              <img
                src="./src/images/Cyber.png"
                alt="Cyber Security Preview"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-gray-600 rounded-full"></div>
          </div>
        </div>

        <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-t from-black via-transparent to-black opacity-70 -z-10"></div>
      </div>

      <div className="mt-12 mb-10 px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-gray-900">
          Our Staff
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
          <div className="w-64 sm:w-72 bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl">
            <img
              className="object-cover w-full h-64 transition-transform duration-500 hover:scale-110"
              src="https://images.unsplash.com/photo-1542156822-6924d1a71ace?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
              alt="avatar"
            />
            <div className="py-6 text-center px-4">
              <a href="#" className="block text-2xl font-bold text-black mb-2">
                John Doe
              </a>
              <span className="text-lg text-gray-300">Software Engineer</span>
            </div>
          </div>

          <div className="w-64 sm:w-72 bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl">
            <img
              className="object-cover w-full h-64 transition-transform duration-500 hover:scale-110"
              src="https://plus.unsplash.com/premium_photo-1661717876697-1c47186f54fd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="avatar"
            />
            <div className="py-6 text-center px-4">
              <a href="#" className="block text-2xl font-bold text-white mb-2 hover:text-yellow-400">
                Dea Smith
              </a>
              <span className="text-lg text-gray-300">QA</span>
            </div>
          </div>

          <div className="w-64 sm:w-72 bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl">
            <img
              className="object-cover w-full h-64 transition-transform duration-500 hover:scale-110"
              src="https://images.unsplash.com/photo-1622117529958-21841d15c368?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="avatar"
            />
            <div className="py-6 text-center px-4">
              <a href="#" className="block text-2xl font-bold text-white mb-2 hover:text-yellow-400">
                John Smith
              </a>
              <span className="text-lg text-gray-300">Web Development</span>
            </div>
          </div>

          <div className="w-64 sm:w-72 bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl">
            <img
              className="object-cover w-full h-64 transition-transform duration-500 hover:scale-110"
              src="./src/images/VleraIntern.jpg"
              alt="avatar"
            />
            <div className="py-6 text-center px-4">
              <a href="#" className="block text-2xl font-bold text-white mb-2 hover:text-yellow-400">
                Vlera Murati
              </a>
              <span className="text-lg text-gray-300">Intern</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-gray-900">
          Discover Your Meal
        </h1>

          <div className="mb-8 text-center">
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Search for your favorite meal"
          className="border-2 border-gray-300 rounded-xl p-2 w-full max-w-md"
        />
      </div>

      {/* Slider */}
      {meals.length > 0 ? (
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          <img
            src={meals[activeSlide].strMealThumb}
            alt={meals[activeSlide].strMeal}
            className="object-cover w-full h-80 sm:h-96 md:h-[500px]"
          />
          <div className="p-6 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 uppercase">
              {meals[activeSlide].strMeal}
            </h2>
            <p className="mt-4 text-gray-600 line-clamp-6">
              {meals[activeSlide].strInstructions}
            </p>

            {/* Thumbnail-e për të zgjedhur slide */}
            <div className="mt-6 flex justify-center gap-2 flex-wrap">
              {meals.map((meal, index) => (
                <div
                  key={meal.idMeal}
                  onClick={() => setActiveSlide(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden cursor-pointer border-4 transition-all ${
                    activeSlide === index
                      ? "border-green-500 scale-105"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500">No meals found</p>
      )}
    </div>
      <section class="mt-20 mb-20 ">
    <div class="container px-6 py-12 mx-auto">
        <div>
            <p class="font-medium text-blue-500 dark:text-blue-400">Contact us</p>

            <h1 class="mt-2 text-2xl font-semibold text-gray-800 md:text-3xl ">Get in touch</h1>

            <p class="mt-3 text-gray-500 dark:text-gray-400">Our friendly team would love to hear from you.</p>
        </div>

        <div class="grid grid-cols-1 gap-12 mt-10 lg:grid-cols-3">
            <div class="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                    <span class="inline-block p-3 text-blue-500 rounded-full bg-blue-100/80 dark:bg-gray-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                    </span>

                    <h2 class="mt-4 text-base font-medium text-gray-800 ">Email</h2>
                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Our friendly team is here to help.</p>
                    <p class="mt-2 text-sm text-blue-500 dark:text-blue-400">hello@merakiui.com</p>
                </div>

                <div>
                    <span class="inline-block p-3 text-blue-500 rounded-full bg-blue-100/80 dark:bg-gray-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                    </span>
                    
                    <h2 class="mt-4 text-base font-medium text-gray-800 ">Office</h2>
                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Come say hello at our office HQ.</p>
                    <p class="mt-2 text-sm text-blue-500 dark:text-blue-400">100 Smith Street Collingwood VIC 3066 AU</p>
                </div>

                <div>
                    <span class="inline-block p-3 text-blue-500 rounded-full bg-blue-100/80 dark:bg-gray-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                    </span>
                    
                    <h2 class="mt-4 text-base font-medium text-gray-800 ">Phone</h2>
                    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Mon-Fri from 8am to 5pm.</p>
                    <p class="mt-2 text-sm text-blue-500 dark:text-blue-400">+1 (555) 000-0000</p>
                </div>
            </div>

            <div class="overflow-hidden rounded-lg lg:col-span-2 h-96 lg:h-auto">
                <iframe width="100%" height="100%" frameborder="0" title="map" marginheight="0" marginwidth="0" scrolling="no" src="https://maps.google.com/maps?width=100%&amp;height=600&amp;hl=en&amp;q=%C4%B0zmir+(My%20Business%20Name)&amp;ie=UTF8&amp;t=&amp;z=14&amp;iwloc=B&amp;output=embed"></iframe>
            </div>
        </div>
    </div>
</section>
    </>
  );
}
