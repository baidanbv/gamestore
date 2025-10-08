import { RichText, useBlockProps } from "@wordpress/block-editor";
export default function save({ attributes }) {
	const { title, description, link, linkAnchor, video, image, slides } =
		attributes;

	return (
		<>
			<div {...useBlockProps.save()}>
				{video && (
					<video
						className="video-bg"
						loop="loop"
						autoplay=""
						muted
						playsinline
						width="100%"
						height="100%"
					>
						<source className="source-element" src={video} type="video/mp4" />
					</video>
				)}
				{image && <img className="image-bg" src={image} alt="Background" />}
				<div className="hero-mask"></div>

				<div className="hero-content wrapper">
					<RichText.Content tagName="h1" className="hero-title" value={title} />
					<RichText.Content
						tagName="p"
						className="hero-description"
						value={description}
					/>
					<RichText.Content
						tagName="a"
						href={link}
						className="hero-button gamestore-shadow"
						value={linkAnchor}
					/>
				</div>
				{slides.length > 0 && (
					<div className="hero-slider">
						<div className="slider-container wrapper">
							<div className="swiper-wrapper">
								{slides.map((slide, index) => (
									<div className="slide-item swiper-slide" key={index}>
										{slide.lightImage && (
											<img
												src={slide.lightImage}
												alt="logo"
												className="light-logo"
											/>
										)}
										{slide.darkImage && (
											<img
												src={slide.darkImage}
												alt="logo"
												className="dark-logo"
											/>
										)}
									</div>
								))}
							</div>
						</div>
					</div>
				)}
			</div>
		</>
	);
}
