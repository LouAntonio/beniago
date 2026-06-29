import { useEffect, useCallback } from 'react';

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
	const handleKeyDown = useCallback(
		(e) => {
			if (e.key === 'Escape') onClose();
			if (e.key === 'ArrowLeft' && onPrev) onPrev();
			if (e.key === 'ArrowRight' && onNext) onNext();
		},
		[onClose, onPrev, onNext]
	);

	useEffect(() => {
		document.addEventListener('keydown', handleKeyDown);
		document.body.style.overflow = 'hidden';
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
			document.body.style.overflow = '';
		};
	}, [handleKeyDown]);

	return (
		<div className="lightbox-overlay" onClick={onClose}>
			{images.length > 1 && (
				<button
					className="lightbox-nav lightbox-prev"
					onClick={(e) => { e.stopPropagation(); onPrev(); }}
				>
					<i className="bi bi-chevron-left"></i>
				</button>
			)}
			<img
				src={images[currentIndex]}
				alt={`${currentIndex + 1}`}
				onClick={(e) => e.stopPropagation()}
			/>
			{images.length > 1 && (
				<button
					className="lightbox-nav lightbox-next"
					onClick={(e) => { e.stopPropagation(); onNext(); }}
				>
					<i className="bi bi-chevron-right"></i>
				</button>
			)}
			<button className="lightbox-close" onClick={onClose}>
				<i className="bi bi-x-lg"></i>
			</button>
			<div className="lightbox-counter">
				{currentIndex + 1} / {images.length}
			</div>
		</div>
	);
}
