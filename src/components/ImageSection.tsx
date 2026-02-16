import image1 from '../lib/images/amish-thakkar-riV3lfWZoOg-unsplash.jpg';
import image2 from '../lib/images/jayesh-jalodara-bWQ6-0c_ZcM-unsplash.jpg';

export default function ImageSection() {
  return (
    <section className="py-12 bg-[#FFFBEB]">
      {/* Banners Section - Full Width */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-6 lg:px-8">
        {/* First Image */}
        <div className="relative overflow-hidden shadow-xl group cursor-pointer">
          <img
            src={image1}
            alt="Bridal Collection"
            className="w-full h-96 md:h-[28rem] object-cover group-hover:scale-105 transition-transform duration-700 rounded-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col justify-end p-6">
            <div className="text-white text-center">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2 tracking-wider">EXCLUSIVE BRIDAL COLLECTION</h3>
              <p className="text-lg md:text-xl font-light tracking-widest">UP TO 30% OFF</p>
            </div>
          </div>
        </div>

        {/* Second Image */}
        <div className="relative overflow-hidden shadow-xl group cursor-pointer">
          <img
            src={image2}
            alt="Wedding Essentials"
            className="w-full h-96 md:h-[28rem] object-cover group-hover:scale-105 transition-transform duration-700 rounded-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col justify-end p-6">
            <div className="text-white text-center">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2 tracking-wider">TRADITIONAL WEDDING WEAR</h3>
              <p className="text-lg md:text-xl font-light tracking-widest">LIMITED TIME OFFER</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
