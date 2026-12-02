
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Charlie and Cooper | Pet Care & Pet Shop</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- Navigation -->
    <header>
        <nav class="navbar">
            <a href="#home" class="logo">🐾 Charlie <span>& Cooper</span></a>

            <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">
                ☰
            </button>

            <ul class="nav-links" id="navLinks">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#shop">Pet Shop</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>

    <!-- Home Section -->
    <section class="hero" id="home">
        <div class="hero-content">
            <p class="tagline">LOVE. CARE. HAPPY PAWS.</p>
            <h1>Everything Your Pet Needs, All in One Place!</h1>
            <p>
                From professional grooming to comfortable pet boarding,
                we make every pet feel special.
            </p>
            <a href="#services" class="btn">Explore Our Services</a>
        </div>
    </section>

    <!-- About Section -->
    <section class="about section" id="about">
        <div class="about-image">
            <img>
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900"
                alt="Two happy dogs together">
        </div>

        <div class="about-content">
            <p class="tagline">WELCOME TO OUR PET FAMILY</p>
            <h2>About Charlie and Cooper</h2>
            <p>
                Charlie and Cooper is your friendly neighbourhood pet care
                destination. We believe every pet deserves love, comfort,
                attention and the best care possible.
            </p>
            <p>
                Whether your furry friend needs a relaxing spa, a fresh
                grooming session, a safe hostel or quality pet products,
                we are here to help.
            </p>
            <a href="#contact" class="btn">Contact Us</a>
        </div>
    </section>

    <!-- Services Section -->
    <section class="services section" id="services">
        <div class="section-heading">
            <p class="tagline">WHAT WE OFFER</p>
            <h2>Our Pet Care Services</h2>
            <p>Everything to keep your furry friends healthy and happy.</p>
        </div>

        <div class="service-grid">

            <div class="service-card">
                <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=700"
                     alt="Dog enjoying a bath">
                <div class="card-content">
                    <h3>Pet Spa</h3>
                    <p>Relaxing spa treatments to pamper your lovely pets.</p>
                    <a href="#contact">Book Now →</a>
                </div>
            </div>

            <div class="service-card">
                <img src="https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=700"
                     alt="Dog relaxing">
                <div class="card-content">
                    <h3>Pet Hostel</h3>
                    <p>A safe, clean and comfortable stay for your pets.</p>
                    <a href="#contact">Book Now →</a>
                </div>
            </div>

            <div class="service-card">
                <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=700"
                     alt="Pet grooming">
                <div class="card-content">
                    <h3>Pet Grooming</h3>
                    <p>Professional bathing, trimming and styling services.</p>
                    <a href="#contact">Book Now →</a>
                </div>
            </div>

        </div>
    </section>

    <!-- Pet Shop Section -->
    <section class="shop section" id="shop">
        <div class="section-heading">
            <p class="tagline">SHOP FOR YOUR PETS</p>
            <h2>Explore Our Pet Store</h2>
            <p>Everything your pet needs for a happy lifestyle.</p>
        </div>

        <div class="shop-grid">

            <div class="shop-card">
                <img src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=700"
                     alt="Pet food">
                <h3>Pet Food</h3>
                <p>Nutritious food for healthy and happy pets.</p>
                <a href="#contact" class="btn">Enquire Now</a>
            </div>

            <div class="shop-card">
                <img src="https://images.unsplash.com/photo-1601758123927-1964c7e0b5d2?w=700"
                     alt="Pet accessories">
                <h3>Pet Accessories</h3>
                <p>Discover toys, collars, beds and more.</p>
                <a href="#contact" class="btn">Enquire Now</a>
            </div>

        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-us section">
        <div class="section-heading">
            <p class="tagline">WHY PET PARENTS LOVE US</p>
            <h2>We Care Like Family</h2>
        </div>

        <div class="features">
            <div>
                <span>❤️</span>
                <h3>Lots of Love</h3>
                <p>Every pet receives personal attention and care.</p>
            </div>
            <div>
                <span>🐾</span>
                <h3>Expert Care</h3>
                <p>Dedicated services for your furry companions.</p>
            </div>
            <div>
                <span>🏡</span>
                <h3>Safe Environment</h3>
                <p>A clean and comfortable space for every pet.</p>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section class="contact section" id="contact">
        <div class="section-heading">
            <p class="tagline">GET IN TOUCH</p>
            <h2>Let's Make Your Pet Happy!</h2>
            <p>Have questions or want to book a service? Contact us.</p>
        </div>

        <div class="contact-container">
            <div class="contact-info">
                <h3>Charlie and Cooper</h3>
                <p>📍 Your Shop Address, Chennai</p>
                <p>📞 +91 9363056750</p>
                <p>✉️ hello@charlieandcooper.com</p>
                <p>🐾 Your pet's happiness is our priority!</p>
            </div>

            <form id="contactForm">
                <input type="text" id="name" placeholder="Your Name" required>
                <input type="email" id="email" placeholder="Your Email" required>

                <select id="service" required>
                    <option value="">Select a Service</option>
                    <option>Pet Spa</option>
                    <option>Pet Hostel</option>
                    <option>Pet Grooming</option>
                    <option>Pet Food</option>
                    <option>Pet Accessories</option>
                </select>

                <textarea id="message" placeholder="Your Message" rows="5" required></textarea>

                <button type="submit" class="btn">Send Enquiry</button>
            </form>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <h2>🐾 Charlie & Cooper</h2>
        <p>Where Every Paw Finds Love!</p>
        <p>© <span id="year"></span> Charlie and Cooper. All Rights Reserved.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
