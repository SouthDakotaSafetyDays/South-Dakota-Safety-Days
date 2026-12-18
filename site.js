/* =========================================================
   South Dakota Safety Days — top tabs and footer
   Edit the tabs here once and every page updates.
   ========================================================= */

var TABS = [
    { name: 'Home',        link: 'index.html',            page: 'home' },
    { name: 'About',       link: 'about.html',            page: 'about' },
    { name: 'Event Info',  link: 'event-info.html',       page: 'event' },
    { name: 'Past Events', link: 'past-events.html',      page: 'past' },
    { name: 'Across SD',   link: 'across-sd.html',        page: 'across' },
    { name: 'Step Up',     link: 'step-up.html',          page: 'stepup' },
    { name: 'Support',     link: 'support.html',          page: 'support', gold: true },
    { name: 'Resources',   link: 'safety-resources.html', page: 'resources' },
    { name: 'Contact',     link: 'contact.html',          page: 'contact' }
];

var FACEBOOK  = 'https://www.facebook.com/profile.php?id=61577199266169';
var INSTAGRAM = 'https://www.instagram.com/southdakotasafetydays/';
var MERCH     = 'https://southdakotasafetydays.printify.me/';
var EMAIL     = 'SouthDakotaSafetyDays@gmail.com';

(function () {
    var current = document.body.getAttribute('data-page');

    /* ----- Header ----- */
    var tabsHtml = TABS.map(function (t) {
        var cls = [];
        if (t.gold) cls.push('tab-gold');
        if (t.page === current) cls.push('active');
        return '<a href="' + t.link + '"' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' + t.name + '</a>';
    }).join('');

    var header = document.getElementById('site-header');
    if (header) {
        header.className = 'site-header';
        header.innerHTML =
            '<div class="header-inner">' +
                '<a href="index.html" class="brand">' +
                    '<img src="images/LOGO.png" alt="South Dakota Safety Days logo">' +
                    '<div class="brand-name" style="white-space:nowrap;">South Dakota<br>Safety Days<span>Aurora County · South Dakota</span></div>' +
                '</a>' +
                '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="tabs">&#9776; Menu</button>' +
                '<nav class="tabs" id="tabs" aria-label="Main">' + tabsHtml + '</nav>' +
            '</div>';

        var btn = header.querySelector('.menu-btn');
        var tabs = header.querySelector('.tabs');
        btn.addEventListener('click', function () {
            var open = tabs.classList.toggle('open');
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    /* ----- Footer ----- */
    var footer = document.getElementById('site-footer');
    if (footer) {
        var year = new Date().getFullYear();
        var pageLinks = TABS.map(function (t) {
            return '<li><a href="' + t.link + '">' + t.name + '</a></li>';
        }).join('');
        footer.className = 'site-footer';
        footer.innerHTML =
            '<div class="container">' +
                '<div class="footer-grid">' +
                    '<div>' +
                        '<div class="footer-brand"><img src="images/LOGO.png" alt=""><strong>South Dakota Safety Days</strong></div>' +
                        '<p>A yearly event honoring South Dakota\'s firefighters, law enforcement officers, EMTs, paramedics and 911 dispatchers. Founded in Aurora County.</p>' +
                    '</div>' +
                    '<div><h4>Pages</h4><ul class="footer-links">' + pageLinks + '</ul></div>' +
                    '<div><h4>Connect</h4><ul class="footer-links">' +
                        '<li><a href="mailto:' + EMAIL + '">Email us</a></li>' +
                        '<li><a href="' + FACEBOOK + '" target="_blank" rel="noopener">Facebook</a></li>' +
                        '<li><a href="' + INSTAGRAM + '" target="_blank" rel="noopener">Instagram</a></li>' +
                        '<li><a href="' + MERCH + '" target="_blank" rel="noopener">Merch shop</a></li>' +
                    '</ul></div>' +
                '</div>' +
                '<div class="footer-bottom">' +
                    '<p>South Dakota Safety Days is organized by TilTechDoUsPart LLC, a for-profit limited liability company, P.O. Box 391, Plankinton, SD 57368. ' +
                    'Sponsorships and event payments go to the LLC to run the event. They are not charitable contributions and are not tax deductible.</p>' +
                    '<p>&copy; ' + year + ' South Dakota Safety Days. All rights reserved.</p>' +
                '</div>' +
            '</div>';
    }

    /* ----- Home page slideshow ----- */
    var slides = document.querySelectorAll('.slide');
    var dotsBox = document.querySelector('.dots');
    if (slides.length > 1 && dotsBox) {
        var index = 0;
        slides.forEach(function (s, i) {
            var d = document.createElement('button');
            d.className = 'dot' + (i === 0 ? ' active' : '');
            d.setAttribute('aria-label', 'Show photo ' + (i + 1));
            d.addEventListener('click', function () { show(i); });
            dotsBox.appendChild(d);
        });
        var dots = dotsBox.querySelectorAll('.dot');
        function show(i) {
            slides[index].classList.remove('active');
            dots[index].classList.remove('active');
            index = i;
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }
        setInterval(function () { show((index + 1) % slides.length); }, 5000);
    }
})();
