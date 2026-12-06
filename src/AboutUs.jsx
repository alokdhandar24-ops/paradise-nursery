import React from 'react';

export default function AboutUs({ onBack }) {
  return (
    <main className="content-page">
      <button className="text-button" onClick={onBack}>← Back to shopping</button>
      <section className="about-card">
        <p className="eyebrow">OUR STORY</p>
        <h1>About Paradise Nursery</h1>
        <p>
          Paradise Nursery is a welcoming online plant shop created to make it
          easier for everyone to bring the beauty of nature into their homes.
          We believe that a little greenery can make a space feel calmer,
          brighter, and more alive.
        </p>
        <p>
          Our collection focuses on beautiful, approachable houseplants for
          homes and workspaces. Whether you are choosing your first plant or
          adding to an established indoor garden, we want your plant journey to
          feel simple and enjoyable.
        </p>
        <p>
          Thank you for supporting Paradise Nursery. We are happy to help you
          grow your own little paradise.
        </p>
      </section>
    </main>
  );
}
