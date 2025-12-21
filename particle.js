// Particle configuration
var particleConfig = {
    particles: {
        number: {
            value: 300, // Adjust the number of particles
            density: {
                enable: true,
                value_area: 800 // Increase or decrease the area where particles are generated
            }
        },
        color: {
            value: ['#f06292', '#03a9f4'] // Soft pink and bluish colors
        },
        shape: {
            type: 'polygon' // Choose the shape of the particles (e.g., 'circle', 'triangle', 'polygon')
        },
        opacity: {
            value: 0.9, // Set the opacity of the particles
            random: false,
            anim: {
                enable: true
            }
        },
        size: {
            value: 5, // Adjust the size of the particles
            random: true,
            anim: {
                enable: true
            }
        },

        move: {
            enable: true,
            speed: 2, // Adjust the speed at which the particles move
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
                enable: false,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true // Disable interactivity on hover
            },
            onclick: {
                enable: false // Disable interactivity on click
            },
            resize: true
        }
    },
    retina_detect: true
};

//  // Initialize particles for navbar
//  particlesJS('navbar-container', particleConfig);

//  // Initialize particles for sidebar
//  particlesJS('sidebar-container', particleConfig);



