import { Instagram } from 'lucide-react';
import jewelry1 from '../lib/images/graphe-tween-K9zyG48nxIg-unsplash.jpg';
import jewelry2 from '../lib/images/ankitha-v-rao-AJIwIMN4XLw-unsplash.jpg';
import jewelry3 from '../lib/images/pexels-mysara-hassan-116278479-29038003.jpg';
import jewelry4 from '../lib/images/onkar-singh-xwdjxCVfhJw-unsplash.jpg';
import jewelry5 from '../lib/images/anik-das-CEaFv7IlgLU-unsplash.jpg';
import jewelry6 from '../lib/images/hush-naidoo-jade-photography-lwjBhbslaF4-unsplash.jpg';

export default function InstagramSection() {
  const instagramPosts = [
    {
      id: 1,
      image: jewelry1,
    },
    {
      id: 2,
      image: jewelry2,
    },
    {
      id: 3,
      image: jewelry3,
    },
    {
      id: 4,
      image: jewelry4,
    },
    {
      id: 5,
      image: jewelry5,
    },
    {
      id: 6,
      image: jewelry1,
    },
  ];

  return (
    <section className="py-16 bg-[#FFFBEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-rose-900 mb-4">Shop by Instagram</h2>
          <p className="text-rose-900">
            See us on Instagram and shop for these products
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <div
              key={post.id}
              className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer bg-white"
            >
              <img
                src={post.image}
                alt={`Instagram post ${post.id}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
