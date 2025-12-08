/**
 * Gallery Component
 * Handles lightbox functionality for photo galleries
 */

export class Gallery {
  constructor() {
    this.currentIndex = 0;
    this.galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    this.totalImages = this.galleryItems.length;
    
    // Modal elements
    this.modal = document.getElementById('lightbox-modal');
    this.imageContainer = document.getElementById('lightbox-image-container');
    this.counter = document.getElementById('lightbox-counter');
    this.closeBtn = document.getElementById('lightbox-close');
    this.prevBtn = document.getElementById('lightbox-prev');
    this.nextBtn = document.getElementById('lightbox-next');

    if (!this.modal || this.galleryItems.length === 0) {
      return; // Not on gallery page or no items
    }

    this.init();
  }

  init() {
    // Add click handlers to all gallery items
    this.galleryItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        const index = parseInt(item.dataset.imageIndex);
        this.openLightbox(index);
      });
    });

    // Modal controls
    this.closeBtn.addEventListener('click', () => this.closeLightbox());
    this.prevBtn.addEventListener('click', () => this.navigate('prev'));
    this.nextBtn.addEventListener('click', () => this.navigate('next'));

    // Click outside to close
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!this.modal.classList.contains('hidden')) {
        if (e.key === 'Escape') {
          this.closeLightbox();
        } else if (e.key === 'ArrowLeft') {
          this.navigate('prev');
        } else if (e.key === 'ArrowRight') {
          this.navigate('next');
        }
      }
    });
  }

  openLightbox(index) {
    this.currentIndex = index;
    this.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    this.updateDisplay();
  }

  closeLightbox() {
    this.modal.classList.add('hidden');
    document.body.style.overflow = ''; // Restore scrolling
  }

  navigate(direction) {
    if (direction === 'prev') {
      this.currentIndex = (this.currentIndex - 1 + this.totalImages) % this.totalImages;
    } else {
      this.currentIndex = (this.currentIndex + 1) % this.totalImages;
    }
    this.updateDisplay();
  }

  updateDisplay() {
    // Update counter
    this.counter.textContent = `${this.currentIndex + 1} / ${this.totalImages}`;

    // Get the current gallery item to determine its styling
    const currentItem = this.galleryItems[this.currentIndex];
    const itemClasses = currentItem.className;

    // Determine theme color based on item classes
    let themeColor = 'baby-blue';
    if (itemClasses.includes('energy-yellow')) {
      themeColor = 'energy-yellow';
    } else if (itemClasses.includes('mascot-pink')) {
      themeColor = 'mascot-pink';
    }

    // Create placeholder matching the gallery item style
    this.imageContainer.innerHTML = `
      <div class="w-full aspect-video flex items-center justify-center bg-gradient-to-br from-${themeColor}/20 to-mirage">
        <div class="text-center">
          <svg class="w-32 h-32 mx-auto text-${themeColor}/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
          <p class="text-${themeColor}/60 text-lg mt-4">Photo ${this.currentIndex + 1}</p>
        </div>
      </div>
    `;

    // Note: When real images are added, replace the above with:
    // const img = document.createElement('img');
    // img.src = '/path/to/images/' + imageFilename;
    // img.alt = 'Gallery image ' + (this.currentIndex + 1);
    // img.className = 'w-full h-auto max-h-[90vh] object-contain';
    // this.imageContainer.innerHTML = '';
    // this.imageContainer.appendChild(img);
  }
}
