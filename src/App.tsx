import React, { useState } from 'react';
import photoOne from './assets/photo-1.jpg';
import photoTwo from './assets/photo-2.jpg';
import photoThree from './assets/photo-3.jpg';
import photoFour from './assets/photo-4.jpg';

const IMAGES = [photoOne, photoTwo, photoThree, photoFour];
const MIN_WIDTH = 120;
const MAX_WIDTH = 900;
const DEFAULT_WIDTH = 420;

function App() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageWidth, setImageWidth] = useState(DEFAULT_WIDTH);

  const goPrev = () => {
    setActiveImageIndex((prevIndex) =>
      prevIndex === 0 ? IMAGES.length - 1 : prevIndex - 1
    );
  };

  const goNext = () => {
    setActiveImageIndex((prevIndex) =>
      prevIndex === IMAGES.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <main className="page">
      <section className="viewer" aria-label="Просмотр изображений">
        <h1 className="title">Слайдер ширины изображения</h1>

        <div className="viewer-row">
          <button
            type="button"
            className="arrow"
            onClick={goPrev}
            aria-label="Предыдущее изображение"
          >
            &#8592;
          </button>

          <div className="image-frame">
            <img
              src={IMAGES[activeImageIndex]}
              alt={`Картинка ${activeImageIndex + 1}`}
              className="image"
              style={{ width: `${imageWidth}px`, height: 'auto' }}
            />
          </div>

          <button
            type="button"
            className="arrow"
            onClick={goNext}
            aria-label="Следующее изображение"
          >
            &#8594;
          </button>
        </div>

        <div className="slider-block">
          <label className="slider-label" htmlFor="image-width-slider">
            Ширина: {imageWidth}px
          </label>
          <input
            id="image-width-slider"
            className="slider"
            type="range"
            min={MIN_WIDTH}
            max={MAX_WIDTH}
            step={1}
            value={imageWidth}
            onChange={(event) => setImageWidth(Number(event.target.value))}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
