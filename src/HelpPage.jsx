import React, { useMemo, useState } from 'react';
import SiteHeader from './SiteHeader.jsx';

const topics = [
  {
    id: 'shopping',
    title: 'Shopping & checkout',
    subtitle: 'Browse products and use your cart',
    faqs: [
      ['How do I add groceries to my cart?', 'Choose a category on the home page, select “Add to Cart” on an item, then open Cart to review your selections.'],
      ['Why did my cart become empty?', "Your cart is saved in this browser for your current ShopNest account, so it remains available after you refresh or return from another page. Clearing this browser's storage will remove it."],
      ['Does checkout charge my card?', 'No. Checkout is a demonstration only. It displays a confirmation but does not collect payment or place a real order.'],
    ],
  },
  {
    id: 'products',
    title: 'Products & categories',
    subtitle: 'Find items and understand listings',
    faqs: [
      ['How can I find a particular product?', 'Use the category buttons or the grocery search on the home page. Search checks product names and category names.'],
      ['Are the prices and product details real?', 'The catalog and prices are sample data for the ShopNest demo. They are not live inventory or current store prices.'],
      ['Can I request a product that is not listed?', 'The demo catalog is fixed, so it cannot accept product requests yet.'],
    ],
  },
  {
    id: 'account',
    title: 'Account & password',
    subtitle: 'Profile and account security',
    faqs: [
      ['How do I update my password?', 'Open your profile, choose Password, enter your current password, then enter and confirm a new password. The change is saved to this browser’s demo account.'],
      ['Can I recover a forgotten password?', 'Ask a ShopNest administrator to verify your identity and issue a one-time recovery code. No email is sent. The reset changes only this browser’s demo account, and the code expires after 15 minutes. Never use a real or reused password in this demo.'],
      ['How do I sign out?', 'Choose Log out in your profile menu. This signs out the account in this browser.'],
    ],
  },
  {
    id: 'orders',
    title: 'Orders & delivery',
    subtitle: 'What to expect from this demo',
    faqs: [
      ['Where can I track my order?', 'Checkout saves your orders in this browser. Choose My Orders in the navigation bar to view your order history, or Track Order in your profile to check the latest saved status. Live courier location and delivery updates are not available.'],
      ['Can I arrange delivery, pickup, or a return?', 'Not in this demo. It does not create real orders, arrange delivery or pickup, or process returns and refunds.'],
      ['How do I contact ShopNest support?', 'This demo does not have a live support team or configured contact channel.'],
    ],
  },
];

export default function HelpPage({ currentUser }) {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const filteredTopics = useMemo(() => topics.map((topic) => ({
    ...topic,
    faqs: topic.faqs.filter(([question, answer]) => !normalized
      || `${question} ${window.ShopNestI18n?.translate(question) || question} ${answer} ${window.ShopNestI18n?.translate(answer) || answer} ${topic.title} ${window.ShopNestI18n?.translate(topic.title) || topic.title}`.toLowerCase().includes(normalized)),
  })).filter((topic) => topic.faqs.length > 0), [normalized]);
  const answerCount = filteredTopics.reduce((sum, topic) => sum + topic.faqs.length, 0);

  return (
    <div className="app-shell help-page-shell">
      <SiteHeader currentUser={currentUser} activePage="help" />
      <main className="help-board">
        <section className="help-hero" aria-labelledby="help-title">
          <div className="help-hero-copy"><p className="help-eyebrow">SHOPNEST SUPPORT</p><h1 id="help-title">How can we help?</h1><p>Find quick answers about browsing, products, your cart, and your account.</p></div>
          <form className="help-search" role="search" onSubmit={(event) => event.preventDefault()}><label className="sr-only" htmlFor="help-search-input">Search help topics</label><input id="help-search-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search help topics..." autoComplete="off" /><button type="submit">Search</button></form>
        </section>
        <aside className="help-demo-note" aria-label="About this ShopNest demo"><strong>About this demo</strong><p>ShopNest is a front-end shopping demo. Checkout saves orders in this browser but does not process payments or create real deliveries. Live courier updates are not connected.</p></aside>
        <section className="help-topics" aria-label="Browse help topics">{topics.map((topic, index) => <a className="help-topic-card" href={`#${topic.id}`} key={topic.id}><span className="help-topic-number" aria-hidden="true">0{index + 1}</span><span><strong>{topic.title}</strong><small>{topic.subtitle}</small></span><span className="help-topic-arrow" aria-hidden="true">→</span></a>)}</section>
        <section className="help-answers" aria-labelledby="answers-title">
          <div className="help-answers-heading"><div><p className="help-eyebrow">HELP &amp; GUIDES</p><h2 id="answers-title">Frequently asked questions</h2></div><p className="help-search-status" aria-live="polite">{normalized ? `${answerCount} ${answerCount === 1 ? 'answer' : 'answers'} found.` : 'Choose a topic or search for an answer.'}</p></div>
          {!filteredTopics.length && <p className="help-no-results">No answers match that search. Try another word, such as “cart” or “password”.</p>}
          <div className="help-faq-grid">{filteredTopics.map((topic) => <section className="help-faq-group" id={topic.id} key={topic.id}><h3>{topic.title}</h3>{topic.faqs.map(([question, answer]) => <details className="help-faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>)}</div>
        </section>
      </main>
      <footer className="help-footer"><a href="home.html#home">Back to ShopNest</a><span>ShopNest Help Center</span></footer>
    </div>
  );
}
