import Admin from './Admin';
import React, { useState, useEffect } from 'react';
import {
  fetchMenu,
  placeOrder,
  fetchCart,
  addCartItem,
  updateCartItem,
  deleteCartItem,
  clearCart as clearCartApi,
} from './api';

const galleryImages = [
  { src: "images/frenchFries.jpg", label: "Golden Fries" },
  { src: "images/hero-burger.jpg", label: "Signature Burger" },
  { src: "images/pizza.jpg", label: "NY-Style Pizza" },
  { src: "images/salad.jpg", label: "Fresh Caesar" },
];

function Toast({ message, visible }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      left: '50%',
      transform: `translateX(-50%) translateY(${visible ? 0 : '20px'})`,
      opacity: visible ? 1 : 0,
      transition: 'all 0.35s cubic-bezier(.4,0,.2,1)',
      background: '#ffbe33',
      color: '#1a1409',
      padding: '0.75rem 1.5rem',
      borderRadius: '999px',
      fontWeight: 700,
      fontSize: '0.9rem',
      boxShadow: '0 8px 30px rgba(255,190,51,0.4)',
      zIndex: 9999,
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
    }}>
      {message}
    </div>
  );
}

function Navbar({ cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 900,
      background: scrolled ? 'rgba(14,11,8,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,190,51,0.15)' : '1px solid transparent',
      transition: 'all 0.4s ease',
      padding: '0 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '72px',
    }}>
      <a href="#" style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '2rem',
        fontWeight: 900,
        color: '#ffbe33',
        textDecoration: 'none',
        letterSpacing: '-1px'
      }}>
        BFC
      </a>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
        {['Menu', 'About', 'Gallery', 'Contact'].map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              color: 'rgba(255,255,255,0.8)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 500,
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = '#ffbe33'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
          >
            {link}
          </a>
        ))}

        <button
          onClick={onCartOpen}
          style={{
            background: 'rgba(255,190,51,0.12)',
            border: '1.5px solid rgba(255,190,51,0.4)',
            borderRadius: '999px',
            padding: '0.5rem 1.25rem',
            color: '#ffbe33',
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s',
            fontWeight: 600,
          }}
        >
          🛒 <span>Cart</span>
          {cartCount > 0 && (
            <span style={{
              background: '#ff4444',
              color: 'white',
              borderRadius: '999px',
              padding: '0 0.45rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              lineHeight: '1.6'
            }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#ffbe33',
          fontSize: '1.5rem'
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '72px',
          left: 0,
          right: 0,
          background: 'rgba(14,11,8,0.98)',
          borderBottom: '1px solid rgba(255,190,51,0.2)',
          display: 'flex',
          flexDirection: 'column',
          padding: '1rem 2rem 1.5rem',
          gap: '1rem',
        }}>
          {['Menu', 'About', 'Gallery', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                fontSize: '1rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                fontWeight: 500,
              }}
            >
              {link}
            </a>
          ))}

          <button
            onClick={() => {
              onCartOpen();
              setMenuOpen(false);
            }}
            style={{
              background: '#ffbe33',
              border: 'none',
              borderRadius: '999px',
              padding: '0.75rem 1.5rem',
              color: '#1a1409',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer',
              marginTop: '0.5rem',
            }}
          >
            🛒 View Cart {cartCount > 0 && `(${cartCount})`}
          </button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <header id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(135deg, rgba(14,11,8,0.95) 0%, rgba(26,20,9,0.85) 50%, rgba(14,11,8,0.95) 100%), url("images/hero-burger.jpg") center/cover no-repeat',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '6rem 2rem 4rem',
        width: '100%'
      }}>
        <p style={{
          color: '#ffbe33',
          textTransform: 'uppercase',
          letterSpacing: '0.3em',
          fontSize: '0.8rem',
          fontWeight: 700,
          marginBottom: '1.5rem'
        }}>
          EST. 2026 · NEW YORK CITY
        </p>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          fontWeight: 900,
          color: '#fff',
          lineHeight: 1.0,
          margin: '0 0 2rem',
          letterSpacing: '-2px'
        }}>
          Bold Flavors.<br />
          <span style={{ color: '#ffbe33' }}>No Compromises.</span>
        </h1>

        <p style={{
          color: 'rgba(255,255,255,0.65)',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          maxWidth: '500px',
          lineHeight: 1.7,
          marginBottom: '3rem'
        }}>
          Handcrafted burgers, NY-style pizza, and everything in between — made fresh, served hot, every single day.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="#menu"
            style={{
              background: '#ffbe33',
              color: '#1a1409',
              padding: '1rem 2.5rem',
              borderRadius: '999px',
              fontWeight: 800,
              fontSize: '1rem',
              textDecoration: 'none',
              boxShadow: '0 8px 30px rgba(255,190,51,0.35)',
              display: 'inline-block'
            }}
          >
            Order Now
          </a>

          <a
            href="#about"
            style={{
              background: 'transparent',
              color: '#fff',
              padding: '1rem 2.5rem',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '1rem',
              textDecoration: 'none',
              border: '1.5px solid rgba(255,255,255,0.25)',
              display: 'inline-block'
            }}
          >
            Our Story
          </a>
        </div>
      </div>
    </header>
  );
}

function MenuSection({ menuItems, loading, error, onAddToCart }) {
  const [hoveredId, setHoveredId] = useState(null);

  if (loading) {
    return (
      <section id="menu" style={{ background: '#0e0b08', padding: '6rem 2rem', textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.1rem' }}>Loading menu…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section id="menu" style={{ background: '#0e0b08', padding: '6rem 2rem', textAlign: 'center' }}>
        <p style={{ color: '#ff4444' }}>⚠ {error}</p>
      </section>
    );
  }

  return (
    <section id="menu" style={{ background: '#0e0b08', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <p style={{
            color: '#ffbe33',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1rem'
          }}>
            WHAT WE SERVE
          </p>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#fff',
            fontWeight: 900,
            margin: 0,
            letterSpacing: '-1px'
          }}>
            Our Menu
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem'
        }}>
          {menuItems.map(item => (
            <div
              key={item._id}
              onMouseEnter={() => setHoveredId(item._id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                background: hoveredId === item._id ? '#1a1409' : '#13100c',
                border: hoveredId === item._id
                  ? '1.5px solid rgba(255,190,51,0.5)'
                  : '1.5px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(.4,0,.2,1)',
                transform: hoveredId === item._id ? 'translateY(-6px)' : 'translateY(0)',
                boxShadow: hoveredId === item._id
                  ? '0 20px 50px rgba(0,0,0,0.4)'
                  : '0 2px 12px rgba(0,0,0,0.2)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                    transform: hoveredId === item._id ? 'scale(1.07)' : 'scale(1)'
                  }}
                />

                {item.tag && (
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: '#ffbe33',
                    color: '#1a1409',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    padding: '0.25rem 0.75rem',
                    borderRadius: '999px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {item.tag}
                  </span>
                )}
              </div>

              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{
                  color: '#fff',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  margin: '0 0 0.5rem'
                }}>
                  {item.name}
                </h3>

                <p style={{
                  color: 'rgba(255,255,255,0.45)',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  flex: 1,
                  margin: '0 0 1.25rem'
                }}>
                  {item.desc}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.4rem',
                    fontWeight: 900,
                    color: '#ffbe33'
                  }}>
                    ${item.price}
                  </span>

                  <button
                    onClick={(e) => onAddToCart(item, e)}
                    style={{
                      background: hoveredId === item._id ? '#ffbe33' : 'rgba(255,190,51,0.1)',
                      border: '1.5px solid rgba(255,190,51,0.5)',
                      color: hoveredId === item._id ? '#1a1409' : '#ffbe33',
                      padding: '0.5rem 1.25rem',
                      borderRadius: '999px',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{
      background: '#0a0806',
      padding: '6rem 2rem',
      borderTop: '1px solid rgba(255,190,51,0.08)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'center'
      }}>
        <div style={{ position: 'relative' }}>
          <img
            src="images/restaurant.jpg"
            alt="BFC Restaurant"
            style={{
              width: '100%',
              borderRadius: '12px',
              display: 'block',
              border: '1.5px solid rgba(255,190,51,0.2)'
            }}
          />

          <div style={{
            position: 'absolute',
            top: '-12px',
            left: '-12px',
            right: '12px',
            bottom: '12px',
            borderRadius: '12px',
            border: '1.5px solid rgba(255,190,51,0.15)',
            zIndex: -1
          }} />
        </div>

        <div>
          <p style={{
            color: '#ffbe33',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1.5rem'
          }}>
            OUR STORY
          </p>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#fff',
            fontWeight: 900,
            margin: '0 0 1.5rem',
            lineHeight: 1.1
          }}>
            We Are <span style={{ color: '#ffbe33' }}>BFC</span>
          </h2>

          <p style={{
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.8,
            fontSize: '1rem',
            marginBottom: '1rem'
          }}>
            Founded in 2026, we started as a small family kitchen with a big dream: to serve the most authentic, mouth-watering comfort food in the city.
          </p>

          <p style={{
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.8,
            fontSize: '0.95rem'
          }}>
            Every recipe has been passed down and perfected over generations. We believe great food is about honesty — real ingredients, real technique, real love.
          </p>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = (dir) => {
    if (animating) return;

    setAnimating(true);

    setTimeout(() => {
      setCurrent(prev => (prev + dir + galleryImages.length) % galleryImages.length);
      setAnimating(false);
    }, 200);
  };

  return (
    <section id="gallery" style={{
      background: '#0e0b08',
      padding: '6rem 2rem',
      borderTop: '1px solid rgba(255,190,51,0.08)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <p style={{
            color: '#ffbe33',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1rem'
          }}>
            EAT WITH YOUR EYES
          </p>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#fff',
            fontWeight: 900,
            margin: 0
          }}>
            Gallery
          </h2>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
            border: '1.5px solid rgba(255,190,51,0.15)',
            background: '#13100c'
          }}>
            <img
              src={galleryImages[current].src}
              alt={galleryImages[current].label}
              style={{
                width: '100%',
                height: 'clamp(280px, 50vw, 520px)',
                objectFit: 'cover',
                display: 'block',
                opacity: animating ? 0 : 1,
                transition: 'opacity 0.2s ease'
              }}
            />

            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(14,11,8,0.9))',
              padding: '3rem 2rem 1.5rem'
            }}>
              <p style={{
                color: '#ffbe33',
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.5rem',
                fontWeight: 700,
                margin: 0
              }}>
                {galleryImages[current].label}
              </p>

              <p style={{
                color: 'rgba(255,255,255,0.4)',
                fontSize: '0.8rem',
                margin: '0.25rem 0 0'
              }}>
                {current + 1} / {galleryImages.length}
              </p>
            </div>
          </div>

          {[[-1, '❮'], [1, '❯']].map(([dir, icon]) => (
            <button
              key={dir}
              onClick={() => go(dir)}
              style={{
                position: 'absolute',
                top: '50%',
                [dir === -1 ? 'left' : 'right']: '1rem',
                transform: 'translateY(-50%)',
                background: 'rgba(14,11,8,0.8)',
                border: '1.5px solid rgba(255,190,51,0.3)',
                color: '#ffbe33',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                fontSize: '1.1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {icon}
            </button>
          ))}
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          marginTop: '1.25rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          {galleryImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: '80px',
                height: '60px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: i === current ? '2px solid #ffbe33' : '2px solid transparent',
                padding: 0,
                cursor: 'pointer',
                opacity: i === current ? 1 : 0.5
              }}
            >
              <img
                src={img.src}
                alt={img.label}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1.25rem',
    borderRadius: '10px',
    background: 'rgba(255,255,255,0.04)',
    border: '1.5px solid rgba(255,255,255,0.1)',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit'
  };

  return (
    <section id="contact" style={{
      background: '#0a0806',
      padding: '6rem 2rem',
      borderTop: '1px solid rgba(255,190,51,0.08)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '3.5rem' }}>
          <p style={{
            color: '#ffbe33',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1rem'
          }}>
            GET IN TOUCH
          </p>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#fff',
            fontWeight: 900,
            margin: 0
          }}>
            Contact Us
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem'
        }}>
          <div>
            {submitted ? (
              <div style={{
                background: 'rgba(255,190,51,0.1)',
                border: '1.5px solid rgba(255,190,51,0.3)',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{
                  color: '#ffbe33',
                  fontFamily: "'Playfair Display', serif",
                  marginBottom: '0.5rem'
                }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                  We'll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  style={inputStyle}
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  style={inputStyle}
                />

                <textarea
                  placeholder="Your Message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    minHeight: '120px'
                  }}
                />

                <button
                  type="submit"
                  style={{
                    background: '#ffbe33',
                    color: '#1a1409',
                    padding: '1rem',
                    borderRadius: '10px',
                    border: 'none',
                    fontWeight: 800,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(255,190,51,0.3)'
                  }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                ['📍', '123 Burger St, NYC'],
                ['📞', '+1 563 254 5678'],
                ['🕙', 'Mon – Sun, 10 AM – 11 PM']
              ].map(([icon, text]) => (
                <div key={text} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                  <span style={{
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '0.95rem'
                  }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <div style={{
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1.5px solid rgba(255,190,51,0.15)',
              flex: 1,
              minHeight: '250px'
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.735594838559!2d-73.9645291!3d40.7678398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258eb899f0889%3A0xb5e90aa7d877ee1f!2sHunter%20College!5e0!3m2!1sen!2sus!4v1773353791312!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '250px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="restaurant map"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: '#080604',
      borderTop: '1px solid rgba(255,190,51,0.12)',
      padding: '3rem 2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem',
        alignItems: 'center'
      }}>
        <div>
          <h4 style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            marginBottom: '0.75rem'
          }}>
            Find Us
          </h4>

          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', margin: '0 0 0.25rem' }}>
            📍 123 Burger St, NYC
          </p>

          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', margin: 0 }}>
            📞 +1 563 254 5678
          </p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem',
            fontWeight: 900,
            color: '#ffbe33',
            letterSpacing: '-1px'
          }}>
            BFC
          </div>

          <p style={{
            color: 'rgba(255,255,255,0.3)',
            fontSize: '0.75rem',
            margin: '0.25rem 0 0',
            letterSpacing: '0.1em'
          }}>
            BOLD FLAVOR CO.
          </p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <h4 style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            marginBottom: '0.75rem'
          }}>
            Hours
          </h4>

          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', margin: '0 0 0.25rem' }}>
            Mon – Sun
          </p>

          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', margin: 0 }}>
            10:00 AM – 11:00 PM
          </p>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '2rem auto 0',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: '1.5rem',
        textAlign: 'center'
      }}>
        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.8rem', margin: 0 }}>
          © 2026 BFC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function CartPanel({
  cart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemove,
  onClear,
  cartTotal,
  onCheckout,
  checkoutStatus
}) {
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [nameError, setNameError] = useState('');

  const handleCheckout = async () => {
    if (!customerName.trim()) {
      setNameError('Please enter your name.');
      return;
    }

    setNameError('');

    await onCheckout({
      customerName: customerName.trim(),
      notes
    });

    setCustomerName('');
    setNotes('');
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 1000,
            backdropFilter: 'blur(4px)'
          }}
        />
      )}

      <div style={{
        position: 'fixed',
        top: 0,
        right: isOpen ? 0 : '-420px',
        width: '380px',
        height: '100vh',
        zIndex: 1050,
        background: '#0e0b08',
        borderLeft: '1.5px solid rgba(255,190,51,0.2)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'right 0.4s cubic-bezier(.4,0,.2,1)',
        boxShadow: isOpen ? '-20px 0 60px rgba(0,0,0,0.5)' : 'none'
      }}>
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h3 style={{
              color: '#fff',
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.4rem',
              margin: 0
            }}>
              Your Cart
            </h3>

            <p style={{
              color: 'rgba(255,255,255,0.35)',
              fontSize: '0.8rem',
              margin: '0.25rem 0 0'
            }}>
              {cart.length === 0 ? 'Empty' : `${cart.reduce((s, i) => s + i.quantity, 0)} item(s)`}
            </p>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: 'none',
              color: 'rgba(255,255,255,0.6)',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
          {checkoutStatus === 'success' && (
            <div style={{
              background: 'rgba(255,190,51,0.1)',
              border: '1.5px solid rgba(255,190,51,0.3)',
              borderRadius: '12px',
              padding: '1.5rem',
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎉</div>
              <p style={{ color: '#ffbe33', fontWeight: 700, margin: 0 }}>
                Order placed! We'll have it ready soon.
              </p>
            </div>
          )}

          {checkoutStatus === 'error' && (
            <div style={{
              background: 'rgba(255,68,68,0.1)',
              border: '1.5px solid rgba(255,68,68,0.3)',
              borderRadius: '12px',
              padding: '1rem',
              marginBottom: '1rem'
            }}>
              <p style={{ color: '#ff4444', margin: 0, fontSize: '0.9rem' }}>
                ⚠ Order failed — please try again.
              </p>
            </div>
          )}

          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.4 }}>
                🛒
              </div>

              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.95rem' }}>
                Your cart is empty
              </p>
            </div>
          ) : (
            cart.map((item, i) => {
              const itemId = item.menuItemId || item._id;

              return (
                <div
                  key={itemId || i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)'
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      margin: '0 0 0.25rem'
                    }}>
                      {item.name}
                    </p>

                    <p style={{
                      color: '#ffbe33',
                      fontSize: '0.85rem',
                      margin: 0
                    }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <button
                      onClick={() => onUpdateQuantity(itemId, item.quantity - 1)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: 'none',
                        color: '#fff',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        fontSize: '1rem'
                      }}
                    >
                      −
                    </button>

                    <span style={{
                      color: '#fff',
                      minWidth: '20px',
                      textAlign: 'center',
                      fontWeight: 700
                    }}>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => onUpdateQuantity(itemId, item.quantity + 1)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: 'none',
                        color: '#fff',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        fontSize: '1rem'
                      }}
                    >
                      +
                    </button>

                    <button
                      onClick={() => onRemove(itemId)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'rgba(255,100,100,0.6)',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        marginLeft: '0.25rem',
                        padding: '4px'
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.06)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              alignItems: 'baseline'
            }}>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                Total
              </span>

              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.6rem',
                fontWeight: 900,
                color: '#ffbe33'
              }}>
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <input
              type="text"
              placeholder="Your name *"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem 1rem',
                borderRadius: '8px',
                marginBottom: '0.5rem',
                background: 'rgba(255,255,255,0.05)',
                border: `1.5px solid ${nameError ? '#ff4444' : 'rgba(255,255,255,0.12)'}`,
                color: '#fff',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box',
                fontFamily: 'inherit'
              }}
            />

            {nameError && (
              <p style={{
                color: '#ff4444',
                fontSize: '0.8rem',
                margin: '0 0 0.5rem'
              }}>
                {nameError}
              </p>
            )}

            <textarea
              placeholder="Special requests (optional)"
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem 1rem',
                borderRadius: '8px',
                marginBottom: '0.75rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1.5px solid rgba(255,255,255,0.12)',
                color: '#fff',
                fontSize: '0.9rem',
                outline: 'none',
                resize: 'none',
                boxSizing: 'border-box',
                fontFamily: 'inherit'
              }}
            />

            <button
              onClick={handleCheckout}
              disabled={checkoutStatus === 'submitting'}
              style={{
                width: '100%',
                padding: '1rem',
                background: '#ffbe33',
                border: 'none',
                borderRadius: '10px',
                color: '#1a1409',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: checkoutStatus === 'submitting' ? 'not-allowed' : 'pointer',
                marginBottom: '0.75rem',
                opacity: checkoutStatus === 'submitting' ? 0.7 : 1,
                boxShadow: '0 4px 20px rgba(255,190,51,0.35)'
              }}
            >
              {checkoutStatus === 'submitting'
                ? 'Placing order…'
                : `Place Order · $${cartTotal.toFixed(2)}`}
            </button>

            <button
              onClick={onClear}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: 'none',
                border: '1px solid rgba(255,100,100,0.3)',
                borderRadius: '10px',
                color: 'rgba(255,100,100,0.7)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [checkoutStatus, setCheckoutStatus] = useState(null);

  useEffect(() => {
    fetchMenu()
      .then(({ data }) => setMenuItems(data))
      .catch(err => setMenuError(err.message))
      .finally(() => setMenuLoading(false));

    fetchCart()
      .then(({ data }) => setCart(data?.items || []))
      .catch(err => console.error('Cart load failed:', err.message));
  }, []);

  const showToast = (msg) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => setToast(p => ({ ...p, visible: false })), 2200);
  };

  const addToCart = async (item, e) => {
    e?.preventDefault();

    try {
      const response = await addCartItem(item._id);
      setCart(response.data.items || []);
      showToast(`${item.name} added to cart!`);
    } catch (err) {
      console.error('Failed to add item to cart:', err.message);
      showToast('Could not add item to cart');
    }
  };

  const updateQuantity = async (menuItemId, newQuantity) => {
    try {
      if (newQuantity < 1) {
        const response = await deleteCartItem(menuItemId);
        setCart(response.data.items || []);
        return;
      }

      const response = await updateCartItem(menuItemId, newQuantity);
      setCart(response.data.items || []);
    } catch (err) {
      console.error('Failed to update cart item:', err.message);
      showToast('Could not update cart');
    }
  };

  const removeFromCart = async (menuItemId) => {
    try {
      const response = await deleteCartItem(menuItemId);
      setCart(response.data.items || []);
      showToast('Item removed from cart');
    } catch (err) {
      console.error('Failed to remove item from cart:', err.message);
      showToast('Could not remove item');
    }
  };

  const clearCart = async () => {
    try {
      const response = await clearCartApi();
      setCart(response.data.items || []);
      showToast('Cart cleared');
    } catch (err) {
      console.error('Failed to clear cart:', err.message);
      showToast('Could not clear cart');
    }
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const handleCheckout = async ({ customerName, notes }) => {
    setCheckoutStatus('submitting');

    try {
      await placeOrder({
        customerName,
        notes,
        items: cart.map(item => ({
          menuItemId: item.menuItemId || item._id,
          quantity: item.quantity,
        })),
      });

      await clearCartApi();

      setCart([]);
      setCheckoutStatus('success');
      showToast('Order placed! 🎉');

      setTimeout(() => setCheckoutStatus(null), 5000);
    } catch (err) {
      console.error('Order failed:', err.message);
      setCheckoutStatus('error');

      setTimeout(() => setCheckoutStatus(null), 4000);
    }
  };

  if (window.location.pathname === '/admin') return <Admin />;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #0e0b08;
          font-family: 'Segoe UI', system-ui, sans-serif;
        }

        #root {
          max-width: 100% !important;
          border: none !important;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: #0e0b08;
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(255,190,51,0.3);
          border-radius: 3px;
        }

        .desktop-nav {
          display: flex !important;
        }

        .mobile-menu-btn {
          display: none !important;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-btn {
            display: flex !important;
          }

          #about > div {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }

          #contact > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <Navbar cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />

      <Hero />

      <MenuSection
        menuItems={menuItems}
        loading={menuLoading}
        error={menuError}
        onAddToCart={addToCart}
      />

      <AboutSection />
      <GallerySection />
      <ContactSection />
      <Footer />

      <CartPanel
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
        cartTotal={cartTotal}
        onCheckout={handleCheckout}
        checkoutStatus={checkoutStatus}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}

export default App;