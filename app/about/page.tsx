import React from 'react'

const page = () => {
 return (
    <main className="bg-[#f3f5f3]">
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          <p className="eyebrow">Our story</p>
          <h1 className="section-title mt-5">
            Built around
            <br />
            the <em>table.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[#59645c]">
            Ember began with a simple belief: the best meals feel less like a performance and more
            like an invitation. In 2018, friends Mara and Elias opened our doors with twelve tables
            and one wood-fired oven.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#59645c]">
            Today, the room is bigger, but the idea has not changed. We cook with the seasons, buy
            from people we know, and make space for the kind of evenings you wish would last a
            little longer.
          </p>
        </div>
        <div className="relative min-h-[500px] overflow-hidden rounded-[36px] bg-[#1e3327]">
          <img
            src="/images/restaurant-hero.png"
            alt="Our warmly lit dining room"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[#f3f5f3]/95 p-6 backdrop-blur">
            <p className="font-display text-3xl">“Care is the secret ingredient.”</p>
            <p className="mt-2 text-sm uppercase tracking-widest text-[#b85e35]">
              Mara Costa, co-founder
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#1e3327] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow text-[#efbd78]">What guides us</p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[28px] bg-white/15 md:grid-cols-3">
            {[
              [
                "01",
                "Cook with the season",
                "Our menu moves with nearby farms, the coast, and what tastes best right now.",
              ],
              [
                "02",
                "Waste less, value more",
                "Whole-animal cooking, thoughtful portions, and creative use of every stem and peel.",
              ],
              [
                "03",
                "Hospitality for everyone",
                "Warm service without ceremony, whether it is Tuesday dinner or your biggest celebration.",
              ],
            ].map(([n, title, text]) => (
              <div className="bg-[#1e3327] p-8 lg:p-10" key={n}>
                <span className="text-sm text-[#efbd78]">{n}</span>
                <h3 className="mt-10 font-display text-3xl">{title}</h3>
                <p className="mt-4 leading-7 text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default page