
        function selectLanguage(language) {
            console.log('Selected language:', language);
            // Add language change functionality here
        }

        // Add smooth scroll and interaction effects
        document.addEventListener('DOMContentLoaded', function() {
            const cardDemo = document.querySelector('.card-demo-container');
            
            cardDemo.addEventListener('click', function() {
                // Add card demo functionality
                alert('Health Card Preview - Coming Soon!');
            });

            // Add parallax effect to background
            window.addEventListener('scroll', function() {
                const scrolled = window.pageYOffset;
                const parallax = document.querySelector('body');
                const speed = scrolled * 0.5;
                parallax.style.backgroundPosition = `center ${speed}px`;
            });
        });
    