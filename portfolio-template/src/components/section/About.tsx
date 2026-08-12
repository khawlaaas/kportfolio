import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AsciiMorphText from '../AsciiMorphText';
import TypewriterCarousel from '../TypewriterCarousel';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors, withAlpha } from '../../hooks/useThemeColors';
import { aboutMeJournalWebp800, aboutMeJournalWebp400, profile1, profile2, profile3, stickers as stickerImages } from '../../assets';


const About = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [asciiText, setAsciiText] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSticker, setSelectedSticker] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();

  const roles = [
    'AI & CS Engineering Student',
    'Tech Enthusiast',
    'JLMIST',
    'Yapper',
    'Gamer',
  ];

  const profileImages = [
    { 
      src: profile1, 
      caption: "I’m khawla and I am a 4th year Artificial Intelligence and Computer Science Student at Ensam Casablanca, I am passionate about learning and developing tech solutions that make a real impact.\n" +
          "I’m creative, motivated and very competitive. I enjoy the process of trial and error and I’m a team player."
    },
    { 
      src: profile2, 
      caption: "I’m also a JLMIST, a big part of my university experience is being a board member of JLM (Jeunes Leaders Marocains), which is a humanitarian and social club with over 135 active members, so if I’m not coding I’m more likely than not organizing and preparing our next initiative."
    },
    { 
      src: profile3, 
      caption: "I have a lot of hobbies and I mean a LOT but these are my current favorites: solving 2k+ puzzles, open world gaming, crocheting, taking pics on my digicam, coloring and finally overusing my ability to make websites"
    }
  ];

  const fullAsciiArt = `⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢠⡾⠲⠶⣤⣀⣠⣤⣤⣤⡿⠛⠿⡴⠾⠛⢻⡆⠀⠀⠀
⠀⠀⠀⣼⠁⠀⠀⠀⠉⠁⠀⢀⣿⠐⡿⣿⠿⣶⣤⣤⣷⡀⠀⠀
⠀⠀⠀⢹⡶⠀⠀⠀⠀⠀⠀⠈⢯⣡⣿⣿⣀⣰⣿⣦⢂⡏⠀⠀
⠀⠀⢀⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠉⠹⣍⣭⣾⠁⠀⠀
⠀⣀⣸⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣸⣧⣤⡀
⠈⠉⠹⣏⡁⠀⢸⣿⠀⠀⠀⢀⡀⠀⠀⠀⣿⠆⠀⢀⣸⣇⣀⠀
⠀⠐⠋⢻⣅⡄⢀⣀⣀⡀⠀⠯⠽⠂⢀⣀⣀⡀⠀⣤⣿⠀⠉⠀
⠀⠀⠴⠛⠙⣳⠋⠉⠉⠙⣆⠀⠀⢰⡟⠉⠈⠙⢷⠟⠈⠙⠂⠀
⠀⠀⠀⠀⠀⢻⣄⣠⣤⣴⠟⠛⠛⠛⢧⣤⣤⣀⡾⠀⠀⠀⠀⠀`;

  // Typewriter effect for ASCII art
  useEffect(() => {
    let currentIndex = 0;
    const typingSpeed = 3; // Speed in milliseconds

    const typeWriter = () => {
      if (currentIndex < fullAsciiArt.length) {
        setAsciiText(fullAsciiArt.substring(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeWriter, typingSpeed);
      }
    };

    // Start typing after a small delay
    const startDelay = setTimeout(() => {
      typeWriter();
    }, 500);

    return () => clearTimeout(startDelay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!sectionRef.current) {
            ticking = false;
            return;
          }

          const rect = sectionRef.current.getBoundingClientRect();
          const sectionHeight = rect.height;
          const windowHeight = window.innerHeight;

          // Calculate how much of the section is in view
          const visibleTop = Math.max(0, -rect.top);
          const visibleBottom = Math.min(sectionHeight, windowHeight - rect.top);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);

          const progress = visibleHeight / windowHeight;
          setScrollProgress(Math.min(1, Math.max(0, progress)));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  // Carousel navigation functions
  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? profileImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === profileImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const stickers = [
    { id: 1, image: stickerImages[0], initialX: -180, initialY: -80, finalX: -550, finalY: -100, mobileInitialX: -120, mobileInitialY: -60, mobileFinalX: -250, mobileFinalY: -80, caption: "This sticker represents one of my favorite memories and moments." },
    { id: 2, image: stickerImages[1], initialX: 180, initialY: -60, finalX: 600, finalY: -250, mobileInitialX: 120, mobileInitialY: -40, mobileFinalX: 200, mobileFinalY: -120, caption: "A reminder of my passion for creativity and design." },
    { id: 3, image: stickerImages[2], initialX: -160, initialY: 240, finalX: -200, finalY: 380, mobileInitialX: -100, mobileInitialY: 160, mobileFinalX: -120, mobileFinalY: 220, caption: "This symbolizes my love for learning and exploring new technologies." },
    { id: 4, image: stickerImages[3], initialX: 190, initialY: 260, finalX: 500, finalY: 150, mobileInitialX: 110, mobileInitialY: 180, mobileFinalX: 180, mobileFinalY: 120, caption: "A token of appreciation for the small joys in life." },
    { id: 5, image: stickerImages[4], initialX: -200, initialY: 120, finalX: -200, finalY: -380, mobileInitialX: -130, mobileInitialY: 80, mobileFinalX: -130, mobileFinalY: -180, caption: "This sticker captures my adventurous spirit and curiosity." },
    { id: 6, image: stickerImages[5], initialX: 170, initialY: 100, finalX: 150, finalY: -360, mobileInitialX: 110, mobileInitialY: 70, mobileFinalX: 100, mobileFinalY: -160, caption: "A celebration of friendship and the people who inspire me." },
    { id: 7, image: stickerImages[6], initialX: -130, initialY: -130, finalX: -450, finalY: -380, mobileInitialX: -90, mobileInitialY: -90, mobileFinalX: -200, mobileFinalY: -200, caption: "This represents my dedication to continuous growth and improvement." },
    { id: 8, image: stickerImages[7], initialX: 150, initialY: 200, finalX: 200, finalY: 350, mobileInitialX: 100, mobileInitialY: 140, mobileFinalX: 130, mobileFinalY: 200, caption: "A symbol of my creative projects and artistic endeavors." },
    { id: 9, image: stickerImages[8], initialX: -140, initialY: 300, finalX: -500, finalY: 200, mobileInitialX: -90, mobileInitialY: 200, mobileFinalX: -180, mobileFinalY: 160, caption: "This sticker reminds me to stay positive and motivated." },
    { id: 10, image: stickerImages[9], initialX: 200, initialY: 120, finalX: 500, finalY: -380, mobileInitialX: 130, mobileInitialY: 80, mobileFinalX: 200, mobileFinalY: -180, caption: "A reflection of my passion for gaming and interactive experiences." },
    { id: 11, image: stickerImages[10], initialX: -220, initialY: -40, finalX: 600, finalY: 10, mobileInitialX: -140, mobileInitialY: -30, mobileFinalX: 220, mobileFinalY: 10, caption: "This captures moments of inspiration and breakthrough ideas." },
    { id: 12, image: stickerImages[11], initialX: 110, initialY: -180, finalX: 500, finalY: 300, mobileInitialX: 80, mobileInitialY: -120, mobileFinalX: 180, mobileFinalY: 180, caption: "A tribute to my love for music and creative expression." },
    { id: 13, image: stickerImages[12], initialX: -120, initialY: 360, finalX: 500, finalY: -100, mobileInitialX: -80, mobileInitialY: 240, mobileFinalX: 180, mobileFinalY: -80, caption: "This sticker represents my journey in AI and computer science." },
    { id: 14, image: stickerImages[13], initialX: 210, initialY: 40, finalX: -640, finalY: -220, mobileInitialX: 140, mobileInitialY: 30, mobileFinalX: -220, mobileFinalY: -140, caption: "A reminder to embrace challenges and turn them into opportunities." },
    { id: 15, image: stickerImages[14], initialX: -100, initialY: 160, finalX: -400, finalY: 320, mobileInitialX: -70, mobileInitialY: 110, mobileFinalX: -150, mobileFinalY: 200, caption: "This symbolizes my appreciation for aesthetics and beautiful design." },
    { id: 16, image: stickerImages[15], initialX: 130, initialY: -100, finalX: -600, finalY: 100, mobileInitialX: 90, mobileInitialY: -70, mobileFinalX: -200, mobileFinalY: 80, caption: "A celebration of collaboration and teamwork in tech projects." },
  ];

  const getStickerStyle = (sticker: typeof stickers[0]) => {
    const progress = scrollProgress; // Direct progress for spreading effect when closer
    const isMobile = window.innerWidth < 768;
    const isVerySmall = window.innerWidth < 375; // iPhone SE and similar

    // Use mobile positioning on smaller screens
    const initialX = isMobile ? sticker.mobileInitialX : sticker.initialX;
    const initialY = isMobile ? sticker.mobileInitialY : sticker.initialY;
    const finalX = isMobile ? sticker.mobileFinalX : sticker.finalX;
    const finalY = isMobile ? sticker.mobileFinalY : sticker.finalY;

    // Further constrain for very small screens to prevent ANY horizontal overflow
    const constrainedFinalX = isVerySmall
      ? Math.max(-100, Math.min(100, finalX * 0.3))
      : isMobile
        ? Math.max(-150, Math.min(150, finalX * 0.5))
        : finalX;
    const constrainedFinalY = isVerySmall ? finalY * 0.6 : finalY * 0.8;

    const x = initialX + (constrainedFinalX - initialX) * progress;
    const y = initialY + (constrainedFinalY - initialY) * progress;
    const scale = isVerySmall ? 0.4 + (0.15 * progress) : isMobile ? 0.6 + (0.2 * progress) : 0.8 + (0.4 * progress);
    const opacity = 0.9 + (0.1 * progress);
    const rotation = progress * 20; // Add slight rotation

    return {
      transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotation}deg)`,
      opacity,
      transition: 'transform 0.1s ease-out, opacity 0.1s ease-out',
      willChange: 'transform, opacity',
      width: isVerySmall ? '50px' : isMobile ? '60px' : '80px',
      height: isVerySmall ? '50px' : isMobile ? '60px' : '80px',
      filter: `drop-shadow(0 4px 8px ${themeColors.effects.dropShadow})`
    };
  };

  return (
    <section id="about" ref={sectionRef} className="min-h-screen" style={{
      background: themeColors.background.sections?.about || themeColors.background.gradient,
      transition: 'background 0.3s ease-in-out',
      width: '100%',
      maxWidth: '100vw',
      contain: 'layout style'
    }}>
      {/* Hero Section */}
      <div className="py-10 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start max-w-6xl mx-auto gap-8">
            <div className="text-left w-full md:w-auto">
              <div className="ascii-container justify-start text-3xl md:text-4xl lg:text-5xl">
                <AsciiMorphText text="Hi, I'm Khawla EL HAMDI" />
              </div>
              <div className="hero-subtitle justify-start text-base md:text-lg lg:text-xl mt-2">
                <div className="flex flex-wrap items-center justify-start">
                  <span className={isDarkMode ? 'hero-subtitle-dark' : 'hero-subtitle-light'}>I am a&nbsp;</span>
                  <TypewriterCarousel roles={roles} className={isDarkMode ? 'hero-subtitle-dark' : 'hero-subtitle-light'} />
                </div>
              </div>
              <div className="hero-buttons flex justify-start gap-3 mt-4">
                <button
                  className="hero-action-btn text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5"
                  onClick={() => {
                    window.open('/resume.pdf', '_blank');
                  }}
                >
                  Resume →
                </button>
                <Link
                  to="/contact"
                  className="hero-action-btn text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5"
                >
                  Contact →
                </Link>
              </div>
            </div>
            <div className="hidden md:block" style={{ fontSize: '0.8rem', lineHeight: '1', fontFamily: 'monospace', minHeight: '150px', color: isDarkMode ? themeColors.primary : themeColors.colors.pink[500] }}>
              <pre>{asciiText}</pre>
            </div>
          </div>
        </div>
      </div>

      {/* About Section with Stickers and Journal */}
      <div className="py-8 md:py-12 relative" style={{
        background: isDarkMode
          ? 'transparent'
          : `linear-gradient(180deg, transparent 0%, ${withAlpha(themeColors.colors.pink[50], 0.5)} 50%, ${themeColors.colors.pink[25]} 100%)`
      }}>
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="flex items-center justify-center relative min-h-[400px] md:min-h-[600px]">
            {/* Animated Stickers */}
            <div className="absolute inset-0 flex items-center justify-center">
              {stickers.map((sticker) => {
                const isVerySmall = window.innerWidth < 375;
                const isMobile = window.innerWidth < 768;
                return (
                  <img
                    key={sticker.id}
                    src={sticker.image}
                    alt=""
                    className="absolute z-10 select-none cursor-pointer hover:scale-110 transition-transform duration-200"
                    style={getStickerStyle(sticker)}
                    loading={sticker.id <= 4 ? "eager" : "lazy"}
                    decoding="async"
                    width={isVerySmall ? "50" : isMobile ? "60" : "80"}
                    height={isVerySmall ? "50" : isMobile ? "60" : "80"}
                    onClick={() => setSelectedSticker(sticker.id)}
                  />
                );
              })}
            </div>

            {/* About Me Journal Image */}
            <div className="w-full md:max-w-2xl lg:max-w-4xl relative z-20 px-1 md:px-0">
              <div 
                className="relative group transition-transform duration-300 hover:scale-[1.01]" 
              >
                <picture>
                  <source
                    srcSet={`${aboutMeJournalWebp400} 400w, ${aboutMeJournalWebp800} 800w`}
                    sizes="(max-width: 375px) 320px, (max-width: 480px) 400px, (max-width: 768px) 450px, 800px"
                    type="image/webp"
                  />
                  {/* fallback for browsers that dont support webp */}
                  <img
                    src={aboutMeJournalWebp400}
                    alt="Journal page with handwritten personal introduction and interests"
                    className="w-full h-auto object-contain hover:opacity-95 transition-opacity"
                    width="400"
                    height="300"
                    fetchPriority="high"
                    loading="eager"
                    style={{ maxWidth: '100%', height: 'auto' }}
                  />
                </picture>

                {/* Text Content Overlay */}
                {/* To move all content: adjust the p-[8%] (top/bottom) and md:p-[10%] (mobile/desktop) below */}
                <div className="absolute inset-0 flex w-full h-full p-[6%] md:p-[7%] select-none">
                  {/* Left Page - Profile Image */}
                  {/* To move image: adjust pt-[2%] (up/down) and pl-[2%] pr-[6%] (left/right balance) */}
                  <div className="w-1/2 h-full flex flex-col justify-center items-center pt-[1%] md:pt-[2%] pl-[1%] pr-[4%] relative">
                    <div className="relative w-full h-full">
                      {profileImages.map((image, index) => (
                        <img
                          key={index}
                          src={image.src}
                          alt={`Profile photo ${index + 1}`}
                          className={`absolute w-full h-full object-contain transition-opacity duration-500 ${
                            index === currentImageIndex ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-95'
                          }`}
                        />
                      ))}
                    </div>
                    
                    {/* Left Arrow */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        goToPrevious();
                      }}
                      className="absolute left-0 top-1/2 -translate-y-1/2 p-1 md:p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors z-30 pointer-events-auto"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-4 h-4 md:w-6 md:h-6 text-amber-900" />
                    </button>
                  </div>

                  {/* Right Page - Caption */}
                  {/* To move text: adjust pt-[4%] (up/down) and pl-[5%] (left/right) */}
                  <div className="w-1/2 h-full flex flex-col justify-start pt-[4%] md:pt-[5%] pl-[5%] md:pl-[6%] relative">
                    <h3 className="text-[clamp(10px,2.5vw,28px)] font-bold text-gray-800 mb-[4%] leading-tight border-b border-amber-900/20 pb-1" style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                      Hi There!
                    </h3>
                    <div className="relative h-[65%] overflow-hidden">
                      {profileImages.map((image, index) => (
                        <div
                          key={index}
                          className={`absolute inset-0 overflow-y-auto custom-scrollbar transition-opacity duration-500 ${
                            index === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                        >
                          <p className={`text-[clamp(7px,1.5vw,16px)] leading-relaxed font-semibold pr-2 ${isDarkMode ? 'hero-subtitle-dark' : 'hero-subtitle-light'}`} style={{ display: 'block', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: "'Indie Flower', cursive", letterSpacing: '0.05em' }}>
                            {image.caption}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Right Arrow */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        goToNext();
                      }}
                      className="absolute right-0 top-1/2 -translate-y-1/2 p-1 md:p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors z-30 pointer-events-auto"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-amber-900" />
                    </button>

                    <div className="mt-auto pb-[8%] md:pb-[10%] text-center">
                      <span className="text-[clamp(8px,1.2vw,14px)] text-amber-900/60 font-medium">
                        Photo {currentImageIndex + 1} of {profileImages.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticker Modal */}
      {selectedSticker !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
          onClick={() => setSelectedSticker(null)}
        >
          <div
            className="relative flex flex-col items-center justify-center max-w-md w-full animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Zoomed Sticker */}
            <img
              src={stickers.find(s => s.id === selectedSticker)?.image}
              alt="Selected sticker"
              className="w-64 h-64 object-contain mb-6 drop-shadow-2xl"
              style={{
                filter: `drop-shadow(0 10px 30px ${themeColors.effects.dropShadow})`,
                animation: 'zoom-in 0.3s ease-out'
              }}
            />

            {/* Caption */}
            <div
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-2xl max-w-sm"
              style={{
                backgroundColor: isDarkMode ? themeColors.colors.dark[800] : themeColors.colors.white,
              }}
            >
              <p
                className={`text-center text-base md:text-lg leading-relaxed ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}
                style={{
                  fontFamily: "'Indie Flower', cursive",
                }}
              >
                {stickers.find(s => s.id === selectedSticker)?.caption}
              </p>
            </div>

            {/* Close hint */}
            <button
              onClick={() => setSelectedSticker(null)}
              className="mt-6 px-6 py-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white font-medium"
            >
              Click anywhere to close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;