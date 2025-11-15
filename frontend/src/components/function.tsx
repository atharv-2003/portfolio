import { useState, useEffect } from 'react';

// Utility functions
export const $ = (sel: string, root: Document | Element = document) => root.querySelector(sel);
export const $$ = (sel: string, root: Document | Element = document) => Array.from(root.querySelectorAll(sel));

// Custom hooks and components
export const useYear = () => {
  return new Date().getFullYear();
};

export const useMobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return { isOpen, toggleMenu, closeMenu };
};

export const useContrast = () => {
  const [isStrong, setIsStrong] = useState(false);

  const toggleContrast = () => {
    setIsStrong(!isStrong);
    document.querySelectorAll('.glass').forEach(el => {
      if (!isStrong) {
        el.classList.add('glass-strong');
      } else {
        el.classList.remove('glass-strong');
      }
    });
    showToast(!isStrong ? 'High contrast on' : 'High contrast off');
  };

  return { isStrong, toggleContrast };
};

export const useCopyEmail = () => {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('atharvsanjaypol@gmail.com');
      showToast('Email copied to clipboard');
    } catch {
      showToast('Copy not available');
    }
  };

  return { copyEmail };
};

export const useProjectFilter = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterProjects = (tag: string) => {
    setActiveFilter(tag);
    const projectCards = $$('#projectsGrid .project-card');
    projectCards.forEach(card => {
      const tags = card.getAttribute('data-tags') || '';
      const show = tag === 'all' || tags.split(' ').includes(tag);
      (card as HTMLElement).style.display = show ? '' : 'none';
    });
  };

  return { activeFilter, filterProjects };
};

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return { isOpen, openModal, closeModal };
};

export const useContactForm = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Message sent! I\'ll get back to you soon.');
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return { status, handleSubmit };
};

export const useToast = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');

  const showToast = (text: string) => {
    setMessage(text);
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 1600);
  };

  return { isVisible, message, showToast };
};

// Toast component
export const Toast = ({ isVisible, message }: { isVisible: boolean; message: string }) => {
  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-[70]">
      <div className="glass-strong rounded-xl px-4 py-2 text-sm flex items-center gap-2">
        <span>{message}</span>
      </div>
    </div>
  );
};

// Modal component
export const Modal = ({ 
  isOpen, 
  onClose, 
  children 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  children: React.ReactNode; 
}) => {
  if (!isOpen) return null;

  return (
    <div 
      id="modal" 
      className="fixed inset-0 z-[60]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative mx-auto max-w-2xl mt-24 px-4">
        <div className="glass-strong rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h4 className="font-bold">Project Preview</h4>
            <button 
              onClick={onClose}
              className="hover-glow glass rounded-lg px-3 py-1.5 text-sm"
            >
              Close
            </button>
          </div>
          <div className="mt-4 rounded-xl bg-white/5 ring-1 ring-white/10 p-4 text-white/80">
            {children || 'This is a lightweight preview area. Replace with screenshots, details, or a live embed.'}
          </div>
        </div>
      </div>
    </div>
  );
};

// Smooth scroll utility
export const smoothScroll = (targetId: string) => {
  const target = document.querySelector(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Skills animation observer
export const useSkillsAnimation = () => {
  useEffect(() => {
    const skillBars = $$('.skill-bar');
    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const level = entry.target.getAttribute('data-level');
          requestAnimationFrame(() => {
            (entry.target as HTMLElement).style.width = level + '%';
          });
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    
    skillBars.forEach(bar => skillObserver.observe(bar));

    return () => {
      skillBars.forEach(bar => skillObserver.unobserve(bar));
    };
  }, []);
};

// Print functionality
export const usePrint = () => {
  const handlePrint = () => {
    window.print();
  };

  return { handlePrint };
};

// Global toast function for use outside components
let globalToast: (text: string) => void;

export const setGlobalToast = (toastFn: (text: string) => void) => {
  globalToast = toastFn;
};

export const showToast = (text: string) => {
  if (globalToast) {
    globalToast(text);
  } else {
    console.log('Toast:', text);
  }
};

// Initialize all functionality
export const initializeApp = () => {
  // Set year
  const yearElement = $('#year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
  }

  // Smooth scroll for in-page links
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      smoothScroll(href);
    });
  });
};

export default {
  $,
  $$,
  useYear,
  useMobileMenu,
  useContrast,
  useCopyEmail,
  useProjectFilter,
  useModal,
  useContactForm,
  useToast,
  useSkillsAnimation,
  usePrint,
  Toast,
  Modal,
  smoothScroll,
  showToast,
  setGlobalToast,
  initializeApp
};
